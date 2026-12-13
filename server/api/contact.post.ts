import nodemailer from 'nodemailer'

interface ContactSubmission {
  name?: unknown
  email?: unknown
  message?: unknown
}

const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX_REQUESTS = 5
const requestHistory = new Map<string, number[]>()
let lastRateLimitCleanup = 0

function consumeRateLimit(keys: string[]) {
  const now = Date.now()
  const windowStart = now - RATE_LIMIT_WINDOW_MS

  if (now - lastRateLimitCleanup >= RATE_LIMIT_WINDOW_MS) {
    for (const [key, timestamps] of requestHistory) {
      const recentTimestamps = timestamps.filter(timestamp => timestamp > windowStart)
      if (recentTimestamps.length) {
        requestHistory.set(key, recentTimestamps)
      } else {
        requestHistory.delete(key)
      }
    }
    lastRateLimitCleanup = now
  }

  const recentRequestsByKey = new Map(
    keys.map((key) => {
      const timestamps = (requestHistory.get(key) ?? []).filter(timestamp => timestamp > windowStart)
      return [key, timestamps] as const
    })
  )

  const retryAt = Math.max(
    ...[...recentRequestsByKey.values()]
      .filter(timestamps => timestamps.length >= RATE_LIMIT_MAX_REQUESTS)
      .map(timestamps => (timestamps[0] ?? now) + RATE_LIMIT_WINDOW_MS),
    0
  )

  if (retryAt > now) {
    return Math.max(1, Math.ceil((retryAt - now) / 1000))
  }

  for (const [key, timestamps] of recentRequestsByKey) {
    requestHistory.set(key, [...timestamps, now])
  }
  return 0
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('\'', '&#39;')
}

function renderTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => values[key] ?? '')
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactSubmission>(event)
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  const normalizedEmail = email.toLowerCase()
  const clientIp = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const rateLimitKeys = [`ip:${clientIp}`]
  if (email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    rateLimitKeys.push(`email:${normalizedEmail}`)
  }

  const retryAfter = consumeRateLimit(rateLimitKeys)
  if (retryAfter) {
    setResponseHeader(event, 'Retry-After', retryAfter)
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please wait before trying again.'
    })
  }

  if (
    !name ||
    name.length > 100 ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message ||
    message.length > 5000
  ) {
    throw createError({ statusCode: 400, statusMessage: 'Please provide a valid name, email, and message.' })
  }

  const config = useRuntimeConfig(event)
  const smtpPort = Number(config.smtpPort)
  if (
    !config.smtpHost ||
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535 ||
    !config.smtpUser ||
    !config.smtpPassword ||
    !config.smtpFromEmail ||
    !config.contactEmail
  ) {
    throw createError({ statusCode: 500, statusMessage: 'Email service is not configured.' })
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPassword
    }
  })

  const templateValues = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    message: escapeHtml(message)
  }
  const templateStorage = useStorage('assets:templates')
  const [acknowledgementTemplate, notificationTemplate] = await Promise.all([
    templateStorage.getItem<string>('contact-acknowledgement.html'),
    templateStorage.getItem<string>('contact-notification.html')
  ])
  if (!acknowledgementTemplate || !notificationTemplate) {
    throw createError({ statusCode: 500, statusMessage: 'Email templates could not be loaded.' })
  }

  await Promise.all([
    transporter.sendMail({
      from: config.smtpFromEmail,
      to: config.contactEmail,
      replyTo: email,
      subject: 'New portfolio contact form message',
      html: renderTemplate(notificationTemplate, templateValues)
    }),
    transporter.sendMail({
      from: config.smtpFromEmail,
      to: email,
      subject: 'Thanks for your message',
      html: renderTemplate(acknowledgementTemplate, templateValues)
    })
  ])

  return { success: true }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image', '@nuxt/ui', '@nuxtjs/sitemap'],
  site: {
    url: 'https://dhruvkkanwar.vercel.app'
  },
  sitemap: {
    defaults: {
      changefreq: 'monthly',
      priority: 0.8
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    smtpHost: '',
    smtpPort: 465,
    smtpUser: '',
    smtpPassword: '',
    smtpFromEmail: '',
    contactEmail: ''
  },
  nitro: {
    serverAssets: [
      { baseName: 'templates', dir: './templates' }
    ]
  },
  app: {
    head: {
      title: 'Dhruv Kanwar | Portfolio',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'description', content: 'Dhruv Kanwar builds business websites, booking systems and custom web applications for small businesses.' },
        { name: 'author', content: 'Dhruv Kanwar' },
        { name: 'google-site-verification', content: 'gN7qjmt-OvcvyC-GTNHXcfK0kMcYq4vLTTm_x1KC0a4' },
        { name: 'theme-color', content: '#38BDF8' },
        { property: 'og:title', content: 'Dhruv Kanwar | Portfolio' },
        { property: 'og:description', content: 'Business websites, booking systems and custom web applications for small businesses.' },
        { property: 'og:image', content: 'https://dhruvkkanwar.vercel.app/Dhruv-Profile-Picture.jpg' },
        { property: 'og:type', content: 'website' }
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/Dhruv-Profile-Picture.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap' }
      ]
    }
  }
})

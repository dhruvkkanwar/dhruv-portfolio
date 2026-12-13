// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image', '@nuxt/ui'],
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
        { name: 'description', content: 'Portfolio of Dhruv Kanwar — Cloud & AI Engineer passionate about building intelligent and scalable systems.' },
        { name: 'author', content: 'Dhruv Kanwar' },
        { name: 'theme-color', content: '#38BDF8' },
        { property: 'og:title', content: 'Dhruv Kanwar | Portfolio' },
        { property: 'og:description', content: 'Explore projects, experience, and work by Dhruv Kanwar — Cloud & AI Engineer.' },
        { property: 'og:image', content: '/Dhruv-Profile-Picture.jpg' },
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

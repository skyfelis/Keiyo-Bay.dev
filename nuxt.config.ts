import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxt/content'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  content: { experimental: { sqliteConnector: 'native' } },
  runtimeConfig: { public: { siteUrl: 'https://keiyo-bay.dev', connpassUrl: "https://keiyo-bay.connpass.com/", discordUrl: "https://discord.gg/5tpcnwBQm2" } },
  app: { head: { htmlAttrs: { lang: 'ja' }, link: [{ rel: 'icon', type: 'image/svg+xml', href: '/keiyo-bay.svg' }] } }
})

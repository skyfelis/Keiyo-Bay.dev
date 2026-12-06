import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxt/content'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  content: { experimental: { sqliteConnector: 'native' } },
  runtimeConfig: { public: { connpassUrl: "https://keiyo-bay.connpass.com/", discordUrl: "https://discord.gg/5tpcnwBQm2" } },
  app: { head: { htmlAttrs: { lang: 'ja' }, link: [{ rel: 'icon', type: 'image/svg+xml', href: '/keiyo-bay.svg' }], meta: [
    { name: 'description', content: '市川・浦安・江戸川を中心に活動する、情報処理を学ぶ学生とITエンジニアのための地域コミュニティです。' }
  ] } }
})

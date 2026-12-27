import svgLoader from 'vite-svg-loader'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/google-fonts',
    '@nuxtjs/mdc'
  ],
  vite: {
    plugins: [
      svgLoader(),
    ]
  },
  i18n: {
    experimental: {
      typedOptionsAndMessages: 'all'
    },
    strategy: 'no_prefix',
    locales: [
      {
        code: 'en',
        language: 'en-US',
        file: 'en-US.json'
      },
      {
        code: 'pt-br',
        language: 'pt-BR',
        file: 'pt-BR.json'
      }
    ],
    defaultLocale: 'en'
  },
  googleFonts: {
    families: {
      "Noto Sans Mono": true,
    }
  }
})
import { resolve } from 'node:path'
import { sites } from './config/sites'
import svgLoader from 'vite-svg-loader'

const site = sites.find(({ code }) => code === process.env.SITE_LOCALE)
if (process.env.SITE_LOCALE && !site) {
  throw new Error(`Unknown SITE_LOCALE: ${process.env.SITE_LOCALE}`)
}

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
  app: site ? { head: { htmlAttrs: { lang: site.language } } } : {},
  nitro: site ? { output: { publicDir: resolve('.cache', 'sites', site.code) } } : {},
  runtimeConfig: {
    public: { siteHostname: site?.hostname ?? '' }
  },
  i18n: {
    experimental: {
      typedOptionsAndMessages: 'all'
    },
    strategy: 'no_prefix',
    locales: (site ? [site] : sites).map(({ code, language, file }) => ({ code, language, file })),
    defaultLocale: site?.code ?? 'en',
    ...(site && { detectBrowserLanguage: false })
  },
  googleFonts: {
    families: {
      "Noto Sans Mono": true,
    }
  }
})
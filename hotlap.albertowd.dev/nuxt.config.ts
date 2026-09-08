import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

// Vercel sets VERCEL=1 on every build it runs. Web Analytics is served from
// /_vercel/insights, so it is only worth shipping on a Vercel deployment.
const onVercel = Boolean(process.env.VERCEL)

export default defineNuxtConfig({
  // Client-side rendered single page app, generated to static files.

  modules: [
    '@nuxt/eslint',
    '@vite-pwa/nuxt',
    'nuxt-gtag'
  ],
  ssr: false,

  // Components live in per-component folders alongside their .ts script and
  // .css files; only the .vue file is the component, and names stay unprefixed.
  components: [
    { extensions: ['.vue'], path: '~/components', pathPrefix: false }
  ],

  app: {
    head: {
      titleTemplate: '%s',
      title: 'HotLap Velopark',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { content: 'Site sobre o HotLap Velopark.', name: 'description' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // Vuetify's default typeface, previously pulled in by @nuxtjs/vuetify.
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap'
        }
      ]
    }
  },

  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/default.scss'
  ],

  // Build-time flags exposed to the client bundle.
  runtimeConfig: {
    public: {
      vercelAnalytics: onVercel
    }
  },

  build: {
    transpile: ['vuetify']
  },

  compatibilityDate: '2026-09-07',

  vite: {
    // Vuetify ships its own Vue plugin transform for asset URLs in templates.
    vue: {
      template: { transformAssetUrls }
    },
    plugins: [
      vuetify({ autoImport: true })
    ]
  },

  eslint: {
    config: {
      // Match the comma and quote style this codebase already uses.
      stylistic: {
        commaDangle: 'never',
        quotes: 'single'
      }
    }
  },

  // Google tag: `manual` keeps the module active but defers loading the script
  // to ~/plugins/analytics.client, which skips localhost.
  gtag: {
    id: 'G-Q6JCM5FMLL',
    initMode: 'manual'
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'HotLap Velopark',
      short_name: 'HotLap',
      description: 'Site sobre o HotLap Velopark.',
      lang: 'pt_BR',
      theme_color: '#f67e00',
      background_color: '#1e1e1e',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
      ]
    },
    workbox: {
      navigateFallback: '/',
      // Precache the shell and the results data only. The ~120 photos and track
      // images are 16MB together, far too much to pull down on a first visit.
      globPatterns: ['**/*.{js,css,html,ico,json,webmanifest,woff,woff2}'],
      runtimeCaching: [
        {
          handler: 'StaleWhileRevalidate',
          options: {
            cacheName: 'hotlap-images',
            expiration: { maxAgeSeconds: 60 * 60 * 24 * 30, maxEntries: 128 }
          },
          urlPattern: /\/(?:img|icons)\/.*\.(?:webp|png)$/
        }
      ]
    },
    client: {
      installPrompt: false
    }
  }
})

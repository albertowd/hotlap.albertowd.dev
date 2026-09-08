import type { Plugin } from '@nuxt/types'

/**
 * Hosts that must never report analytics. Covers `nuxt dev` as well as a
 * production build served locally (`npm start` or the nginx container), which
 * the `@nuxtjs/gtm` `enabled` flag alone would not catch.
 */
const LOCAL_HOSTS = /^(?:localhost|0\.0\.0\.0|127(?:\.\d{1,3}){3}|\[?::1\]?)$|\.(?:local|localhost)$/i

const analytics: Plugin = ({ $gtm }) => {
  if (LOCAL_HOSTS.test(window.location.hostname)) {
    return
  }

  // The gtm module only defines the injector at build time (autoInit: false),
  // so googletagmanager.com is not contacted until this call.
  $gtm.init()

  // Vercel Web Analytics serves its script from /_vercel/insights, which only
  // exists on a Vercel deployment; other builds never bundle or load it.
  if (process.env.VERCEL_ANALYTICS) {
    import('@vercel/analytics')
      .then(({ inject }) => inject())
      .catch(() => { /* analytics must never break the page */ })
  }
}

export default analytics

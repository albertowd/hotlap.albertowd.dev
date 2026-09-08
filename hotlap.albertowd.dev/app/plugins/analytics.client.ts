/**
 * Hosts that must never report analytics. Covers `nuxt dev` as well as a
 * production build served locally (`nuxt preview` or the nginx container),
 * which a build-time flag alone would not catch.
 */
const LOCAL_HOSTS = /^(?:localhost|0\.0\.0\.0|127(?:\.\d{1,3}){3}|\[?::1\]?)$|\.(?:local|localhost)$/i

export default defineNuxtPlugin(() => {
  if (LOCAL_HOSTS.test(window.location.hostname)) {
    return
  }

  // nuxt-gtag is configured with `enabled: false`, so googletagmanager.com is
  // not contacted until this call.
  useGtag().initialize()

  // Vercel Web Analytics serves its script from /_vercel/insights, which only
  // exists on a Vercel deployment; other hosts never load it.
  if (useRuntimeConfig().public.vercelAnalytics) {
    import('@vercel/analytics')
      .then(({ inject }) => inject({ framework: 'nuxt' }))
      .catch(() => { /* analytics must never break the page */ })
  }
})

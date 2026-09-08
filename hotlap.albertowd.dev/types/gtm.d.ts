/**
 * `@nuxtjs/gtm` ships no typings, so declare the slice of `$gtm` this app uses.
 */
interface Gtm {
  /** Injects the GTM script for `id`, defaulting to the id set in nuxt.config. */
  init (id?: string): void
  /** Pushes an event onto the configured data layer. */
  push (event: Record<string, unknown>): void
}

declare module '@nuxt/types' {
  interface Context {
    $gtm: Gtm
  }

  interface NuxtAppOptions {
    $gtm: Gtm
  }
}

declare module 'vue/types/vue' {
  interface Vue {
    $gtm: Gtm
  }
}

export {}

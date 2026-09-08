const SITE = 'https://hotlap.albertowd.dev'

export interface HotlapSeo {
  /** Meta description, reused for the Open Graph description. */
  description: string
  /** File name inside /img/meta used as the Open Graph image. */
  image: string
  /** Route path, e.g. '/editions'. */
  path: string
  /** Page title, reused for the Open Graph title. */
  title: string
}

/**
 * Applies this site's page metadata. Replaces the hand-written head() blocks
 * that were duplicated across every page; useSeoMeta also emits the og: tags
 * as `property`, which the old `name`-based version got wrong.
 */
export function useHotlapSeo (seo: HotlapSeo): void {
  useSeoMeta({
    appleMobileWebAppTitle: seo.title,
    description: seo.description,
    ogDescription: seo.description,
    ogImage: `${SITE}/img/meta/${seo.image}`,
    ogLocale: 'pt_BR',
    ogTitle: seo.title,
    ogUrl: `${SITE}${seo.path}`,
    title: seo.title
  })
}

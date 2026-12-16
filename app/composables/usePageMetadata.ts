/**
 * Metadata of a page for browsers, screen readers, search engines and social networks.
 *
 * @module
 */
import { useHead, useRoute, useSeoMeta } from '#imports'
import sharePreviewImage from '~/assets/images/share-preview.jpg'
import { SITE_NAME, toAbsoluteUrl, toCanonicalUrl } from '~/site'

/**
 * Metadata that every page states about itself.
 */
export interface PageMetadata {
  /**
   * Title of the page, which browser tabs, screen readers, search engines and shared links show:
   * the topic of the page first, then the name of the association, e.g.
   * `Overlay-Tools – Digitale Barrierefreiheit e.V.`.
   */
  title: string
  /**
   * Summary of the page in one or two sentences of at most 160 characters, which search engines
   * show below the title and social networks below shared links.
   */
  description: string
}

/**
 * Text alternative of the preview image of shared links, at most 80 characters, which fit on one
 * line of a braille display.
 */
const SHARE_PREVIEW_IMAGE_ALT =
  'Logo des Vereins Digitale Barrierefreiheit e.V. über bunten Papierfiguren'

/**
 * Sets the metadata of the current page: its title and description, its canonical address, under
 * which search engines index it, and the preview that social networks show for links to it, with
 * the key visual of the website and the logo of the association as its image.
 *
 * @param metadata - Title and description of the page.
 */
export function usePageMetadata({ title, description }: PageMetadata): void {
  const canonicalUrl = toCanonicalUrl(useRoute().path)

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
    meta: [{ name: 'twitter:image:alt', content: SHARE_PREVIEW_IMAGE_ALT }],
  })
  useSeoMeta({
    title,
    description,
    ogType: 'website',
    ogSiteName: SITE_NAME,
    ogLocale: 'de_DE',
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ogImage: {
      url: toAbsoluteUrl(sharePreviewImage),
      type: 'image/jpeg',
      width: 1200,
      height: 630,
      alt: SHARE_PREVIEW_IMAGE_ALT,
    },
    twitterCard: 'summary_large_image',
  })
}

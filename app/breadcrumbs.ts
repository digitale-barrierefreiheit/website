/**
 * Breadcrumb trails, which show visitors where a page lies in the structure of the website, as
 * WCAG success criterion 2.4.8 Location asks.
 *
 * @module
 */

/**
 * Page in a breadcrumb trail.
 */
export interface Breadcrumb {
  /** Short name of the page. */
  name: string
  /** Path of the page. */
  path: string
}

/**
 * Home page, which starts every breadcrumb trail and the sitemap.
 */
export const HOME_PAGE: Breadcrumb = { name: 'Startseite', path: '/' }

/**
 * Short names of the pages of the website by their paths, in the order in which the sitemap lists
 * them below the page above them. Every page needs one, and so does every page above it.
 */
export const PAGE_NAMES: ReadonlyMap<string, string> = new Map([
  [HOME_PAGE.path, HOME_PAGE.name],
  ['/accessibility', 'Barrierefreiheit'],
  ['/kb', 'Wissenswertes'],
  ['/kb/accessibility', 'Barrierefreiheit'],
  ['/kb/accessibility-providers', 'Anbietervergleich'],
  ['/kb/overlay-tools', 'Overlay-Tools'],
  ['/legal-notice', 'Impressum'],
  ['/privacy-policy', 'Datenschutzerklärung'],
  ['/accessibility-statement', 'Erklärung zur Barrierefreiheit'],
  ['/accessibility-statement/conformance-reports', 'Konformitätsberichte'],
  ['/accessibility-statement/conformance-reports/website', 'Konformitätsbericht der Website'],
  ['/sitemap', 'Seitenübersicht'],
])

/**
 * Finds the trail of pages that leads from the home page to a page.
 *
 * @param path - Path of the page, with or without a slash at the end.
 * @returns The home page, the pages above the page and the page itself, in this order.
 * @throws If the page or a page above it has no name in {@link PAGE_NAMES}.
 */
export function findBreadcrumbTrail(path: string): Breadcrumb[] {
  const segments = path.split('/').filter((segment) => segment !== '')
  const paths = ['/', ...segments.map((_, index) => `/${segments.slice(0, index + 1).join('/')}`)]

  return paths.map((pagePath) => {
    const name = PAGE_NAMES.get(pagePath)
    if (name === undefined) {
      throw new Error(`The page ${pagePath} has no name for breadcrumb trails.`)
    }
    return { name, path: pagePath }
  })
}

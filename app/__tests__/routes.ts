/**
 * Routes of the website that the end-to-end tests of the built site check.
 *
 * @module
 */

/**
 * Paths of all pages of the website. Every route MUST be listed here.
 */
export const TEST_URLS = [
  '/',
  '/accessibility',
  '/kb',
  '/kb/accessibility',
  '/kb/accessibility-providers',
  '/kb/overlay-tools',
  '/legal-notice',
  '/privacy-policy',
  '/accessibility-statement',
  '/accessibility-statement/conformance-reports',
  '/accessibility-statement/conformance-reports/website',
  '/sitemap',
] as const

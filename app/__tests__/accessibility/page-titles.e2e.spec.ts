/**
 * Checks that every page of the built site has its own title that describes its topic, as WCAG
 * success criterion 2.4.2 Page Titled requires. The title is the first thing that screen readers
 * announce and that browser tabs, bookmarks and the browser history show. The titles are checked in
 * the prerendered pages without JavaScript, which text browsers and braille readers depend on.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Title that each page MUST have, by path: the topic of the page first, then the name of the
 * association. The home page starts with the name of the association.
 */
const PAGE_TITLES: Record<(typeof TEST_URLS)[number], string> = {
  '/': 'Digitale Barrierefreiheit e.V. – Wir geben digitaler Inklusion eine Stimme',
  '/accessibility': 'Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  '/kb': 'Wissenswertes – Digitale Barrierefreiheit e.V.',
  '/kb/accessibility': 'Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  '/kb/accessibility-providers':
    'Anbietervergleich Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  '/kb/overlay-tools': 'Overlay-Tools – Digitale Barrierefreiheit e.V.',
  '/legal-notice': 'Impressum – Digitale Barrierefreiheit e.V.',
  '/privacy-policy': 'Datenschutzerklärung – Digitale Barrierefreiheit e.V.',
  '/accessibility-statement': 'Erklärung zur Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  '/accessibility-statement/conformance-reports':
    'Konformitätsberichte – Digitale Barrierefreiheit e.V.',
  '/accessibility-statement/conformance-reports/website':
    'Konformitätsbericht der Website – Digitale Barrierefreiheit e.V.',
  '/sitemap': 'Seitenübersicht – Digitale Barrierefreiheit e.V.',
}

test.use({ javaScriptEnabled: false })

for (const path of TEST_URLS) {
  test(`${path} has a title that describes its topic`, async ({ page }) => {
    await page.goto(path)

    await expect(page).toHaveTitle(PAGE_TITLES[path])
  })
}

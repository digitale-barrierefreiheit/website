/**
 * Checks the tops of the pages of the built site: every page below the home page shows where it
 * lies in the structure of the website in a breadcrumb navigation, as WCAG success criterion 2.4.8
 * Location asks, and every page shows its main heading on the first screen of a phone, so that
 * visitors see at once where they are.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { TEST_URLS } from '../../../__tests__/routes'
import { expectEnhancedTargetSize } from '../../../__tests__/accessibility/target-size'

/**
 * Accessible name of the breadcrumb navigation.
 */
const BREADCRUMB_NAVIGATION_NAME = 'Du bist hier'

/**
 * Link of a breadcrumb trail to a page above the current page.
 */
interface BreadcrumbLink {
  /** Text of the link. */
  name: string
  /** Target of the link. */
  href: string
}

/**
 * Expected breadcrumb trail of a page below the home page.
 */
interface ExpectedTrail {
  /** Path of the page. */
  path: (typeof TEST_URLS)[number]
  /** Links to the pages above the page, starting with the home page. */
  pagesAbove: BreadcrumbLink[]
  /** Name of the page itself, which ends the trail without a link. */
  currentPage: string
}

/**
 * Link of every breadcrumb trail to the home page.
 */
const HOME_PAGE: BreadcrumbLink = { name: 'Startseite', href: '/' }

/**
 * Link of the breadcrumb trails of the articles to the knowledge base.
 */
const KNOWLEDGE_BASE: BreadcrumbLink = { name: 'Wissenswertes', href: '/kb' }

/**
 * Link of the breadcrumb trails of the conformance reports to the accessibility statement.
 */
const ACCESSIBILITY_STATEMENT: BreadcrumbLink = {
  name: 'Erklärung zur Barrierefreiheit',
  href: '/accessibility-statement',
}

/**
 * Expected breadcrumb trails of all pages below the home page.
 */
const EXPECTED_TRAILS: ExpectedTrail[] = [
  { path: '/legal-notice', pagesAbove: [HOME_PAGE], currentPage: 'Impressum' },
  { path: '/privacy-policy', pagesAbove: [HOME_PAGE], currentPage: 'Datenschutzerklärung' },
  {
    path: '/accessibility-statement',
    pagesAbove: [HOME_PAGE],
    currentPage: 'Erklärung zur Barrierefreiheit',
  },
  {
    path: '/accessibility-statement/conformance-reports',
    pagesAbove: [HOME_PAGE, ACCESSIBILITY_STATEMENT],
    currentPage: 'Konformitätsberichte',
  },
  {
    path: '/accessibility-statement/conformance-reports/website',
    pagesAbove: [
      HOME_PAGE,
      ACCESSIBILITY_STATEMENT,
      { name: 'Konformitätsberichte', href: '/accessibility-statement/conformance-reports' },
    ],
    currentPage: 'Konformitätsbericht der Website',
  },
  { path: '/sitemap', pagesAbove: [HOME_PAGE], currentPage: 'Seitenübersicht' },
  { path: '/accessibility', pagesAbove: [HOME_PAGE], currentPage: 'Barrierefreiheit' },
  { path: '/kb', pagesAbove: [HOME_PAGE], currentPage: 'Wissenswertes' },
  {
    path: '/kb/accessibility',
    pagesAbove: [HOME_PAGE, KNOWLEDGE_BASE],
    currentPage: 'Barrierefreiheit',
  },
  {
    path: '/kb/accessibility-providers',
    pagesAbove: [HOME_PAGE, KNOWLEDGE_BASE],
    currentPage: 'Anbietervergleich',
  },
  {
    path: '/kb/overlay-tools',
    pagesAbove: [HOME_PAGE, KNOWLEDGE_BASE],
    currentPage: 'Overlay-Tools',
  },
]

/**
 * Screens of small phones in CSS pixels, on whose first screen the main heading MUST be visible.
 */
const PHONE_SCREENS = [
  { width: 320, height: 568 },
  { width: 375, height: 667 },
] as const

/**
 * Finds the breadcrumb navigation on the current page.
 *
 * @param page - Page with the navigation.
 * @returns Locator of the navigation landmark.
 */
function findBreadcrumbNavigation(page: Page) {
  return page.getByRole('navigation', { name: BREADCRUMB_NAVIGATION_NAME })
}

for (const { path, pagesAbove, currentPage } of EXPECTED_TRAILS) {
  test(`${path} shows where it lies in the website`, async ({ page }) => {
    await page.goto(path)

    const breadcrumbs = findBreadcrumbNavigation(page)
    const links = breadcrumbs.getByRole('listitem').getByRole('link')

    await expect(breadcrumbs.getByRole('listitem')).toHaveText([
      ...pagesAbove.map(({ name }) => name),
      currentPage,
    ])
    await expect(links).toHaveText(pagesAbove.map(({ name }) => name))
    for (const [index, { href }] of pagesAbove.entries()) {
      await expect(links.nth(index)).toHaveAttribute('href', href)
      await expectEnhancedTargetSize(links.nth(index))
    }
    await expect(breadcrumbs.locator('[aria-current="page"]')).toHaveText(currentPage)
  })
}

test('/ needs no breadcrumb navigation, because it is the top of the website', async ({ page }) => {
  await page.goto('/')

  await expect(findBreadcrumbNavigation(page)).toHaveCount(0)
})

for (const { width, height } of PHONE_SCREENS) {
  test.describe(`on a phone screen of ${width} × ${height} CSS pixels`, () => {
    test.use({ viewport: { width, height } })

    for (const path of TEST_URLS) {
      test(`${path} shows its main heading on the first screen`, async ({ page }) => {
        await page.goto(path, { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)

        const box = await page.getByRole('main').getByRole('heading', { level: 1 }).boundingBox()

        expect(box ? box.y + box.height : Infinity).toBeLessThanOrEqual(height)
      })
    }
  })
}

/**
 * Checks that every page of the built site leads from its footer to the provider identification
 * and the privacy policy, which § 5 DDG and Art. 13 GDPR require to be available at all times, and
 * to the accessibility statement and its feedback mechanism, which § 7 BITV 2.0 asks to reach from
 * every page. The links are large enough to hit, as WCAG success criterion 2.5.5 Target Size
 * (Enhanced) asks.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../__tests__/accessibility/target-size'
import { TEST_URLS } from '../../../__tests__/routes'

/**
 * Links of the navigation in the footer, with their texts and targets.
 */
const LEGAL_LINKS = [
  { name: 'Impressum', href: '/legal-notice' },
  { name: 'Datenschutzerklärung', href: '/privacy-policy' },
  { name: 'Erklärung zur Barrierefreiheit', href: '/accessibility-statement' },
  { name: 'Barriere melden', href: '/accessibility-statement#feedback' },
  { name: 'Seitenübersicht', href: '/sitemap' },
] as const

/**
 * Finds the navigation with the legal information in the footer of the current page.
 *
 * @param page - Page that shows the footer.
 * @returns Locator of the navigation.
 */
function findLegalNavigation(page: Page) {
  return page.getByRole('contentinfo').getByRole('navigation', { name: 'Service und Rechtliches' })
}

for (const path of TEST_URLS) {
  test(`${path} links to the legal information from its footer`, async ({ page }) => {
    await page.goto(path)

    const links = findLegalNavigation(page).getByRole('link')

    await expect(links).toHaveText(LEGAL_LINKS.map(({ name }) => name))
    for (const [index, { href }] of LEGAL_LINKS.entries()) {
      await expect(links.nth(index)).toHaveAttribute('href', href)
    }
  })
}

for (const { name } of LEGAL_LINKS) {
  test(`the link "${name}" in the footer is large enough to hit`, async ({ page }) => {
    await page.goto('/')

    await expectEnhancedTargetSize(findLegalNavigation(page).getByRole('link', { name }))
  })
}

test('the link "Barriere melden" leads to the heading of the feedback mechanism', async ({
  page,
}) => {
  await page.goto('/')
  await findLegalNavigation(page).getByRole('link', { name: 'Barriere melden' }).click()
  await page.waitForURL('**/accessibility-statement#feedback')

  const target = page.locator('#feedback')

  await expect(target).toHaveRole('heading')
  await expect(target).toHaveText('Barriere melden')
  await expect(target).toBeInViewport()
})

test('a printed page leaves out the navigation in the footer', async ({ page }) => {
  await page.goto('/')
  await page.emulateMedia({ media: 'print' })

  await expect(findLegalNavigation(page)).toBeHidden()
})

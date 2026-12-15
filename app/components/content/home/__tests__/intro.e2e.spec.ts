/**
 * Checks the introduction at the top of the home page of the built site: its heading and subtitle
 * stand over the key visual of the association and MUST keep a contrast ratio of at least 4.5:1
 * with it, as WCAG success criterion 1.4.6 Contrast (Enhanced) requires for large text, and it
 * invites visitors to become a member.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../../__tests__/accessibility/target-size'
import { measureLowestTextContrast } from '../../../../__tests__/accessibility/contrast'
import { expectFormatAndSizeInLinkText } from '../../../../__tests__/file-links'

/**
 * Path of the membership application form that the introduction links to.
 */
const MEMBERSHIP_APPLICATION_PATH = '/files/mitgliedsantrag.pdf'

/**
 * Lowest contrast ratio that WCAG success criterion 1.4.6 Contrast (Enhanced) allows for large
 * text.
 */
const MINIMUM_CONTRAST = 4.5

/**
 * Color schemes in which the key visual differs.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Screen widths in CSS pixels at which the heading and the subtitle cover different parts of the
 * key visual.
 */
const SCREEN_WIDTHS = [320, 390, 768, 1024, 1280, 1440] as const

/**
 * Finds the main heading of the home page, which the introduction starts with.
 *
 * @param page - Home page.
 * @returns Locator of the heading.
 */
function findMainHeading(page: Page): Locator {
  return page.getByRole('main').getByRole('heading', { level: 1 })
}

test('the subtitle belongs to the heading, which does not repeat it as its description', async ({
  page,
}) => {
  await page.goto('/')

  const headingGroup = page
    .getByRole('main')
    .locator('hgroup')
    .filter({ has: page.getByRole('heading', { level: 1 }) })

  await expect(headingGroup).toContainText('Inklusion beginnt online')
  await expect(findMainHeading(page)).toHaveAccessibleDescription('')
})

test('the introduction links to the membership application', async ({ page }) => {
  await page.goto('/')

  const applicationLink = page
    .getByRole('main')
    .getByRole('link', { name: 'Mitglied werden' })
    .first()

  await expect(applicationLink).toHaveAttribute('href', MEMBERSHIP_APPLICATION_PATH)
  await expectFormatAndSizeInLinkText(applicationLink)
  await expectEnhancedTargetSize(applicationLink)
})

for (const colorScheme of COLOR_SCHEMES) {
  for (const width of SCREEN_WIDTHS) {
    test.describe(`in ${colorScheme} mode on a ${width} CSS pixel wide screen`, () => {
      test.use({ colorScheme, viewport: { width, height: 900 } })

      test('the heading and the subtitle contrast enough with the key visual', async ({ page }) => {
        await page.goto('/', { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)

        const heading = findMainHeading(page)
        const subtitle = page.getByText('Inklusion beginnt online')

        expect(await measureLowestTextContrast(heading), 'heading').toBeGreaterThanOrEqual(
          MINIMUM_CONTRAST,
        )
        expect(await measureLowestTextContrast(subtitle), 'subtitle').toBeGreaterThanOrEqual(
          MINIMUM_CONTRAST,
        )
      })
    })
  }
}

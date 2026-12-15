/**
 * Checks the banner that invites visitors at the end of every page of the built site to become a
 * member of the association. Its link to the membership application lights up under the pointer,
 * also when the user prefers reduced motion, and keeps a contrast ratio of at least 7:1 against
 * its gradient, which axe-core cannot measure.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { measureLowestTextContrast } from '../../../../__tests__/accessibility/contrast'
import { expectEnhancedTargetSize } from '../../../../__tests__/accessibility/target-size'
import { expectFormatAndSizeInLinkText } from '../../../../__tests__/file-links'

/**
 * Path of the membership application form that the banner links to.
 */
const MEMBERSHIP_APPLICATION_PATH = '/files/mitgliedsantrag.pdf'

/**
 * Lowest contrast ratio that WCAG success criterion 1.4.6 Contrast (Enhanced) requires for the text
 * of the link to the membership application.
 */
const ENHANCED_CONTRAST = 7

/**
 * Color schemes in which the link to the membership application MUST light up and stay readable.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Finds the membership banner on the current page.
 *
 * @param page - Page that shows the banner.
 * @returns Locator of the complementary landmark of the banner.
 */
function findMembershipBanner(page: Page): Locator {
  return page.getByRole('complementary').filter({ hasText: 'Werde Teil der Bewegung!' })
}

test('the banner links to the membership application', async ({ page }) => {
  await page.goto('/')

  const applicationLink = findMembershipBanner(page).getByRole('link', { name: 'Mitglied werden' })

  await expect(applicationLink).toHaveAttribute('href', MEMBERSHIP_APPLICATION_PATH)
  await expectFormatAndSizeInLinkText(applicationLink)
  await expectEnhancedTargetSize(applicationLink)
})

test('the banner offers no button, because it triggers no action', async ({ page }) => {
  await page.goto('/')

  await expect(findMembershipBanner(page).getByRole('button')).toHaveCount(0)
})

for (const colorScheme of COLOR_SCHEMES) {
  test.describe(`in ${colorScheme} mode with reduced motion`, () => {
    test.use({ colorScheme, reducedMotion: 'reduce' })

    test('the application link lights up under the pointer and stays readable', async ({
      page,
    }) => {
      await page.goto('/')
      const applicationLink = findMembershipBanner(page).getByRole('link', {
        name: 'Mitglied werden',
      })

      const contrastAtRest = await measureLowestTextContrast(applicationLink)
      await applicationLink.hover()
      const contrastUnderPointer = await measureLowestTextContrast(applicationLink)

      expect(contrastUnderPointer, 'brighter background behind the dark text').toBeGreaterThan(
        contrastAtRest,
      )
      expect(contrastUnderPointer, 'contrast under the pointer').toBeGreaterThanOrEqual(
        ENHANCED_CONTRAST,
      )
    })
  })
}

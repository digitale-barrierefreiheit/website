/**
 * Checks the banner that invites visitors at the end of every page of the built site to become a
 * member of the association.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../../__tests__/accessibility/target-size'
import { expectFormatAndSizeInLinkText } from '../../../../__tests__/file-links'

/**
 * Path of the membership application form that the banner links to.
 */
const MEMBERSHIP_APPLICATION_PATH = '/files/mitgliedsantrag.pdf'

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

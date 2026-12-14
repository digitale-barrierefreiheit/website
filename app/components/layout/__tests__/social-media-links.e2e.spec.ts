/**
 * Checks the links to the social media profiles of the association in the footer of the built site.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import {
  expectEnhancedTargetSize,
  MINIMUM_TARGET_SIZE,
} from '../../../__tests__/accessibility/target-size'
import { expectImageLoaded } from '../../../__tests__/images'

/**
 * Name of X as its link shows it. X keeps its former name Twitter in brackets, because many people
 * still know it by that name and the single letter X alone is no clear link text.
 */
const X_NETWORK = 'X (ehemals Twitter)'

/**
 * Social networks whose logos are shown in their brand colors, which stay visible on any
 * background.
 */
const NETWORKS_WITH_COLORED_LOGOS = ['LinkedIn', 'YouTube'] as const

/**
 * Social media profiles of the association: the name of the social network as the link shows it,
 * which is also the accessible name of the link, and the URL of the profile, which is the target of
 * the link.
 */
const SOCIAL_MEDIA_PROFILES = [
  { network: 'LinkedIn', url: 'https://www.linkedin.com/company/106322536/' },
  { network: X_NETWORK, url: 'https://x.com/dbf_ev' },
  { network: 'YouTube', url: 'https://www.youtube.com/@digitale-barrierefreiheit' },
] as const

/**
 * Color settings of the browser with the CSS filter that the white logo of X MUST have in each of
 * them. The logo stays white on the dark footer and turns black only where forced colors, such as
 * the light contrast theme of Windows, give the footer a light background. The rendered colors of
 * an image cannot be read in the browser, so the filter is checked instead.
 */
const X_LOGO_FILTERS_BY_COLOR_SETTING = [
  { forcedColors: 'none', colorScheme: 'light', filter: 'none' },
  { forcedColors: 'none', colorScheme: 'dark', filter: 'none' },
  { forcedColors: 'active', colorScheme: 'light', filter: 'invert(1)' },
  { forcedColors: 'active', colorScheme: 'dark', filter: 'none' },
] as const

/**
 * Finds the link to a social media profile in the footer of the current page.
 *
 * @param page - Page that shows the footer.
 * @param network - Name of the social network, which is the accessible name of the link.
 * @returns Locator of the link.
 */
function findProfileLink(page: Page, network: string): Locator {
  return page.getByRole('contentinfo').getByRole('link', { name: network, exact: true })
}

test('the footer introduces the social media profiles with a heading', async ({ page }) => {
  await page.goto('/')

  const heading = page
    .getByRole('contentinfo')
    .getByRole('heading', { level: 2, name: 'Social Media', exact: true })

  await expect(heading).toBeVisible()
})

for (const { network, url } of SOCIAL_MEDIA_PROFILES) {
  test.describe(`the link to the ${network} profile`, () => {
    test('is named after the social network and leads to the profile', async ({ page }) => {
      await page.goto('/')

      await expect(findProfileLink(page, network)).toHaveAttribute('href', url)
    })

    test('shows the logo of the social network as a decorative image', async ({ page }) => {
      await page.goto('/')

      const logo = findProfileLink(page, network).locator('img')

      await expect(logo).toHaveAttribute('alt', '')
      await expectImageLoaded(logo)
    })

    test(`is at least ${MINIMUM_TARGET_SIZE} CSS pixels wide and high`, async ({ page }) => {
      await page.goto('/')

      await expectEnhancedTargetSize(findProfileLink(page, network))
    })
  })
}

for (const { forcedColors, colorScheme, filter } of X_LOGO_FILTERS_BY_COLOR_SETTING) {
  test.describe(`with forced colors ${forcedColors} in ${colorScheme} mode`, () => {
    test.use({ forcedColors, colorScheme })

    test(`the logo of X has the filter ${filter}`, async ({ page }) => {
      await page.goto('/')

      await expect(findProfileLink(page, X_NETWORK).locator('img')).toHaveCSS('filter', filter)
    })

    test('the colored logos keep their brand colors', async ({ page }) => {
      await page.goto('/')

      for (const network of NETWORKS_WITH_COLORED_LOGOS) {
        const logo = findProfileLink(page, network).locator('img')

        await expect(logo, network).toHaveCSS('filter', 'none')
      }
    })
  })
}

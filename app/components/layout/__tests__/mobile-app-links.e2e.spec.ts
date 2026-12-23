/**
 * Checks the links to the mobile app of the association in the app stores, in the footer of the
 * built site.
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
 * Text on the official badge of Apple's App Store in German, which is the text alternative of the
 * badge and the accessible name of its link.
 */
const APP_STORE_BADGE_TEXT = 'Laden im App Store'

/**
 * Text on the official badge of Google Play in German, which is the text alternative of the badge
 * and the accessible name of its link.
 */
const GOOGLE_PLAY_BADGE_TEXT = 'Jetzt bei Google Play'

/**
 * App stores in the order of their badges: the text on the badge and the URL of the app in the
 * store, which is the target of the link.
 */
const APP_STORES = [
  {
    badgeText: APP_STORE_BADGE_TEXT,
    url: 'https://apps.apple.com/de/app/digitale-barrierefreiheit/id6839176255',
  },
  {
    badgeText: GOOGLE_PLAY_BADGE_TEXT,
    url: 'https://play.google.com/store/apps/details?id=org.digitale_barrierefreiheit.mobile.app&hl=de&gl=DE',
  },
] as const

/**
 * Finds the link to the app in an app store in the footer of the current page.
 *
 * @param page - Page that shows the footer.
 * @param badgeText - Text on the badge of the app store, which is the accessible name of the link.
 * @returns Locator of the link.
 */
function findStoreLink(page: Page, badgeText: string): Locator {
  return page.getByRole('contentinfo').getByRole('link', { name: badgeText, exact: true })
}

test('the footer introduces the mobile app with a heading', async ({ page }) => {
  await page.goto('/')

  const heading = page
    .getByRole('contentinfo')
    .getByRole('heading', { level: 2, name: 'Unsere App', exact: true })

  await expect(heading).toBeVisible()
})

for (const { badgeText, url } of APP_STORES) {
  test.describe(`the link "${badgeText}"`, () => {
    test('leads to the app in the app store', async ({ page }) => {
      await page.goto('/')

      await expect(findStoreLink(page, badgeText)).toHaveAttribute('href', url)
    })

    test('shows the badge of the app store with its text as text alternative', async ({ page }) => {
      await page.goto('/')

      const badge = findStoreLink(page, badgeText).getByRole('img', {
        name: badgeText,
        exact: true,
      })

      await expectImageLoaded(badge)
    })

    test(`is at least ${MINIMUM_TARGET_SIZE} CSS pixels wide and high`, async ({ page }) => {
      await page.goto('/')

      await expectEnhancedTargetSize(findStoreLink(page, badgeText))
    })
  })
}

test('the App Store badge comes first, as Apple requires', async ({ page }) => {
  await page.goto('/')

  const storeLinks = page.getByRole('contentinfo').getByRole('link', {
    name: new RegExp(`^(${APP_STORE_BADGE_TEXT}|${GOOGLE_PLAY_BADGE_TEXT})$`),
  })

  await expect(storeLinks).toHaveCount(2)
  await expect(storeLinks.first()).toHaveAccessibleName(APP_STORE_BADGE_TEXT)
})

test('the Google Play badge is at least as high as the App Store badge, as Google requires', async ({
  page,
}) => {
  await page.goto('/')

  const appStoreBadge = await findStoreLink(page, APP_STORE_BADGE_TEXT)
    .getByRole('img')
    .boundingBox()
  const googlePlayBadge = await findStoreLink(page, GOOGLE_PLAY_BADGE_TEXT)
    .getByRole('img')
    .boundingBox()

  expect(googlePlayBadge?.height).toBeGreaterThanOrEqual(appStoreBadge?.height ?? Infinity)
})

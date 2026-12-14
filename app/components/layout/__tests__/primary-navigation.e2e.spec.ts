/**
 * Checks the primary navigation in the header of the built site. On wide screens it shows all
 * links. On narrow screens a menu button shows and hides them; the menu works with the keyboard and
 * closes where users expect it to. Without JavaScript all links stay visible.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../__tests__/accessibility/target-size'

/**
 * Names of the links of the primary navigation, in their order.
 */
const NAVIGATION_LINKS = [
  'Der Verein',
  'Barrierefreiheit',
  'Wissenswertes',
  'Mitglied werden',
  'Login',
] as const

/**
 * Screen of WCAG success criterion 1.4.10 Reflow, 320 CSS pixels wide, on which a menu button
 * shows and hides the links.
 */
const NARROW_VIEWPORT = { width: 320, height: 640 }

/**
 * Desktop screen, on which all links are shown in a row.
 */
const WIDE_VIEWPORT = { width: 1280, height: 720 }

/**
 * Finds the primary navigation on the current page.
 *
 * @param page - Page with the header.
 * @returns Locator of the navigation landmark.
 */
function findNavigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Hauptnavigation' })
}

/**
 * Finds the button that shows and hides the links of the primary navigation on narrow screens.
 *
 * @param page - Page with the header.
 * @returns Locator of the menu button.
 */
function findMenuButton(page: Page): Locator {
  return findNavigation(page).getByRole('button', { name: 'Menü' })
}

/**
 * Opens the page and waits until its scripts run, so that the menu button works.
 *
 * @param page - Browser page to open the home page in.
 */
async function openHomePage(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'networkidle' })
}

/**
 * Asserts that the primary navigation shows all its links and that each link is large enough to
 * be hit easily.
 *
 * @param page - Page with the header.
 * @throws If a link is missing, hidden or too small.
 */
async function expectAllLinksShown(page: Page): Promise<void> {
  const links = findNavigation(page).getByRole('link')

  await expect(links).toHaveText([...NAVIGATION_LINKS])
  for (const link of await links.all()) {
    await expect(link).toBeVisible()
    await expectEnhancedTargetSize(link)
  }
}

test.describe('on a narrow screen', () => {
  test.use({ viewport: NARROW_VIEWPORT })

  test('a menu button hides the links at first', async ({ page }) => {
    await openHomePage(page)

    const menuButton = findMenuButton(page)

    await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    await expectEnhancedTargetSize(menuButton)
    await expect(findNavigation(page).getByRole('link')).toHaveCount(0)
  })

  test('the keyboard reaches the menu button after the logo and every link of the menu', async ({
    page,
  }) => {
    await openHomePage(page)

    await page.getByRole('banner').getByRole('link', { name: 'Digitale Barrierefreiheit' }).focus()
    await page.keyboard.press('Tab')
    await expect(findMenuButton(page)).toBeFocused()

    await page.keyboard.press('Enter')
    await expect(findMenuButton(page)).toHaveAttribute('aria-expanded', 'true')
    for (const name of NAVIGATION_LINKS) {
      await page.keyboard.press('Tab')
      await expect(findNavigation(page).getByRole('link', { name })).toBeFocused()
    }
    await expectAllLinksShown(page)
  })

  test('Escape closes the menu and returns the focus to the menu button', async ({ page }) => {
    await openHomePage(page)
    await findMenuButton(page).click()
    await findNavigation(page).getByRole('link', { name: NAVIGATION_LINKS[0] }).focus()

    await page.keyboard.press('Escape')

    await expect(findMenuButton(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(findMenuButton(page)).toBeFocused()
    await expect(findNavigation(page).getByRole('link')).toHaveCount(0)
  })

  test('the menu closes when the focus leaves it', async ({ page }) => {
    await openHomePage(page)
    await findMenuButton(page).focus()
    await page.keyboard.press('Enter')

    for (let index = 0; index <= NAVIGATION_LINKS.length; index++) {
      await page.keyboard.press('Tab')
    }

    await expect(findMenuButton(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('the menu closes when the user taps outside of it', async ({ page }) => {
    await openHomePage(page)
    await findMenuButton(page).click()

    await page.mouse.click(NARROW_VIEWPORT.width / 2, NARROW_VIEWPORT.height - 10)

    await expect(findMenuButton(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('the menu closes after the user follows one of its links', async ({ page }) => {
    await openHomePage(page)
    await findMenuButton(page).click()

    await findNavigation(page).getByRole('link', { name: 'Wissenswertes' }).click()

    await expect(page).toHaveURL('/kb')
    await expect(findMenuButton(page)).toHaveAttribute('aria-expanded', 'false')
  })
})

test.describe('without JavaScript on a narrow screen', () => {
  test.use({ viewport: NARROW_VIEWPORT, javaScriptEnabled: false })

  test('all links are shown without a menu button', async ({ page }) => {
    await page.goto('/')

    await expect(findMenuButton(page)).toBeHidden()
    await expectAllLinksShown(page)
  })
})

test.describe('on a wide screen', () => {
  test.use({ viewport: WIDE_VIEWPORT })

  test('all links are shown without a menu button', async ({ page }) => {
    await openHomePage(page)

    await expect(findMenuButton(page)).toBeHidden()
    await expectAllLinksShown(page)
  })
})

test.describe('in dark mode on a wide screen', () => {
  test.use({ viewport: WIDE_VIEWPORT, colorScheme: 'dark' })

  test('the links stand on the header without a box of their own', async ({ page }) => {
    await openHomePage(page)

    await expect(findNavigation(page).getByRole('list')).toHaveCSS(
      'background-color',
      'rgba(0, 0, 0, 0)',
    )
  })
})

/**
 * Checks the logo of the association in the header of the built site.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

/**
 * Name of the association as the logo shows it.
 */
const ASSOCIATION_NAME = 'Digitale Barrierefreiheit e.V.'

/**
 * Name of the logo link: what the picture shows and where the link leads, so that it makes sense
 * on its own in a list of links.
 */
const LOGO_LINK_NAME = 'Logo des Vereins Digitale Barrierefreiheit e.V. – Link zur Startseite'

/**
 * Color schemes with the name of the logo file that the header MUST show in each of them.
 */
const LOGO_FILES_BY_COLOR_SCHEME = [
  { colorScheme: 'light', logoFile: 'site-logo_light' },
  { colorScheme: 'dark', logoFile: 'site-logo_dark' },
] as const

test('the logo links to the home page with the name of the association', async ({ page }) => {
  await page.goto('/kb')

  const logoLink = page.getByRole('banner').getByRole('link', { name: ASSOCIATION_NAME })

  await expect(logoLink).toHaveAttribute('href', '/')
  await expect(logoLink).not.toHaveAttribute('aria-current')
})

test('the logo link names the logo and the home page as its destination', async ({ page }) => {
  await page.goto('/kb')

  const logoLink = page.getByRole('banner').getByRole('link', { name: LOGO_LINK_NAME, exact: true })

  await expect(logoLink).toHaveAttribute('href', '/')
})

test('the logo marks the home page as the current page there', async ({ page }) => {
  await page.goto('/')

  const logoLink = page.getByRole('banner').getByRole('link', { name: ASSOCIATION_NAME })

  await expect(logoLink).toHaveAttribute('aria-current', 'page')
})

for (const { colorScheme, logoFile } of LOGO_FILES_BY_COLOR_SCHEME) {
  test.describe(`in ${colorScheme} mode`, () => {
    test.use({ colorScheme })

    test(`the logo shows the variant for the ${colorScheme} color scheme`, async ({ page }) => {
      await page.goto('/')

      const logoImage = page
        .getByRole('banner')
        .getByRole('link', { name: ASSOCIATION_NAME })
        .locator('img')
      const logoSource = await logoImage.evaluate((image: HTMLImageElement) => image.currentSrc)

      expect(logoSource).toContain(logoFile)
    })
  })
}

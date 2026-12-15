/**
 * Checks the section of the home page of the built site on why accessibility pays off: its key
 * figures stand out from the text as large numbers on screens of every width.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

/**
 * Explanations of the key figures, each of which stands in one paragraph with its figure.
 */
const KEY_FIGURE_EXPLANATIONS = [
  'Kommunale Websites sind nicht barrierefrei.',
  'Menschen in Deutschland leben mit einer Behinderung.',
  'der Bevölkerung stoßen auf digitale Barrieren beim Amt.',
  'Umsatzplus bei barrierefreien Onlineshops.',
] as const

/**
 * Screen widths in CSS pixels: the narrowest screen, a tablet and a desktop.
 */
const SCREEN_WIDTHS = [320, 640, 1280] as const

/**
 * Smallest ratio of the font size of a key figure to the font size of the body text.
 */
const MINIMUM_SIZE_RATIO = 2

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    test('the key figures are at least twice as large as the body text', async ({ page }) => {
      await page.goto('/')
      const bodyText = page.getByText('Digitale Inklusion ist mehr als ein soziales Anliegen.')
      const bodySize = await bodyText.evaluate((element) =>
        parseFloat(getComputedStyle(element).fontSize),
      )

      for (const explanation of KEY_FIGURE_EXPLANATIONS) {
        const figure = page
          .getByRole('paragraph')
          .filter({ hasText: explanation })
          .getByRole('emphasis')
        const figureSize = await figure.evaluate((element) =>
          parseFloat(getComputedStyle(element).fontSize),
        )
        expect(figureSize / bodySize, explanation).toBeGreaterThanOrEqual(MINIMUM_SIZE_RATIO)
      }
    })
  })
}

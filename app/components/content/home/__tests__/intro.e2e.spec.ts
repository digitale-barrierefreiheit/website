/**
 * Checks the introduction at the top of the home page of the built site: its heading and subtitle
 * stand over the key visual of the association and MUST keep a contrast ratio of at least 4.5:1
 * with it, as WCAG success criterion 1.4.6 Contrast (Enhanced) requires for large text.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { measureLowestTextContrast } from '../../../../__tests__/accessibility/contrast'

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

for (const colorScheme of COLOR_SCHEMES) {
  for (const width of SCREEN_WIDTHS) {
    test.describe(`in ${colorScheme} mode on a ${width} CSS pixel wide screen`, () => {
      test.use({ colorScheme, viewport: { width, height: 900 } })

      test('the heading and the subtitle contrast enough with the key visual', async ({ page }) => {
        await page.goto('/', { waitUntil: 'networkidle' })
        await page.evaluate(() => document.fonts.ready)

        const heading = page.getByRole('heading', { level: 1 })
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

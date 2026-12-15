/**
 * Checks the contrast of the texts on the pages of the built site that stand over an image, a
 * gradient or a decorative pseudo-element, in light and dark mode, on a wide and on a narrow screen.
 * axe-core cannot determine the background of these texts and leaves their contrast unchecked, so it
 * is measured on the rendered pixels behind their glyphs instead. Every such text MUST keep a contrast ratio of at least 7:1,
 * or 4.5:1 if it is large, as WCAG success criterion 1.4.6 Contrast (Enhanced) requires.
 *
 * @module
 */
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { TEST_URLS } from '../routes'
import { measureLowestTextContrast } from './contrast'

/**
 * Color schemes the texts MUST be readable in.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Screen sizes on which the texts are checked, because images and gradients lie differently
 * behind the texts on them.
 */
const VIEWPORTS = [
  { name: 'wide', width: 1280, height: 720 },
  { name: 'narrow', width: 320, height: 640 },
] as const

/**
 * Reasons for which axe-core leaves the contrast of a text unchecked that this test measures
 * instead: a background image, a background gradient and a pseudo-element behind the text, e.g. a
 * decorative graphic.
 */
const UNCHECKED_BACKGROUNDS = new Set(['bgImage', 'bgGradient', 'pseudoContent'])

/**
 * Data that the axe-core rule `color-contrast` reports about a text whose contrast it checked or
 * left unchecked.
 */
interface ContrastCheckData {
  /** Reason for which the contrast was left unchecked, e.g. `bgGradient`. */
  messageKey?: string
  /** Contrast ratio that level AA requires for the text: `3:1` for large text, `4.5:1` otherwise. */
  expectedContrastRatio?: string
}

/**
 * Text over an image or a gradient whose contrast axe-core left unchecked.
 */
interface UncheckedText {
  /** CSS selector of the element with the text. */
  selector: string
  /** Lowest contrast ratio that level AAA requires for the text: 4.5 if it is large, 7 otherwise. */
  requiredContrast: number
}

/**
 * Finds the texts of the current page whose contrast axe-core leaves unchecked because they stand
 * over an image or a gradient.
 *
 * @param page - Page with the texts.
 * @returns The texts, each with the contrast ratio it requires.
 */
async function findTextsOverBackgrounds(page: Page): Promise<UncheckedText[]> {
  const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
  return results.incomplete
    .flatMap((rule) => rule.nodes)
    .flatMap((node) => {
      const data = node.any.map((check) => check.data as ContrastCheckData)
      const reason = data.find(({ messageKey }) => UNCHECKED_BACKGROUNDS.has(messageKey ?? ''))
      if (!reason) {
        return []
      }
      const isLarge = reason.expectedContrastRatio === '3:1'
      return [{ selector: node.target.join(' '), requiredContrast: isLarge ? 4.5 : 7 }]
    })
}

for (const colorScheme of COLOR_SCHEMES) {
  for (const viewport of VIEWPORTS) {
    test.describe(`${colorScheme} mode on a ${viewport.name} screen`, () => {
      test.use({ colorScheme, viewport: { width: viewport.width, height: viewport.height } })

      for (const path of TEST_URLS) {
        test(`${path} keeps its texts over images and gradients readable`, async ({ page }) => {
          const response = await page.goto(path, { waitUntil: 'networkidle' })
          expect(response?.status()).toBe(200)

          const lowContrasts: string[] = []
          for (const text of await findTextsOverBackgrounds(page)) {
            const contrast = await measureLowestTextContrast(page.locator(text.selector))
            if (contrast < text.requiredContrast) {
              lowContrasts.push(
                `${text.selector}: ${contrast.toFixed(2)}:1 instead of ${text.requiredContrast}:1`,
              )
            }
          }
          expect(lowContrasts).toEqual([])
        })
      }
    })
  }
}

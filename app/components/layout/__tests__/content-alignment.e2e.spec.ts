/**
 * Checks that the header, the main content and the footer of every page of the built site line up
 * on one grid: the logo, the main heading and the first heading of the footer start at the same
 * distance from the left edge of the screen, on narrow and on wide screens.
 *
 * @module
 */
import { expect, test, type Locator } from '@playwright/test'
import { TEST_URLS } from '../../../__tests__/routes'

/**
 * Screen widths in CSS pixels at which the alignment is checked: a phone, a tablet, a laptop and a
 * screen wider than the content, which is centered there.
 */
const SCREEN_WIDTHS = [320, 768, 1280, 1600] as const

/**
 * Name of the association, which the logo shows.
 */
const ASSOCIATION_NAME = 'Digitale Barrierefreiheit e.V.'

/**
 * Measures where the content of an element starts horizontally: the left edge of its image, or the
 * left edge of its text if it has no image.
 *
 * @param element - Element with an image or a text.
 * @returns Distance of the left edge of the image or text from the left edge of the screen in CSS
 *   pixels.
 */
async function measureContentStart(element: Locator): Promise<number> {
  return element.evaluate((node) => {
    const image = node.querySelector('img')
    if (image) {
      return image.getBoundingClientRect().left
    }
    const text = document.createRange()
    text.selectNodeContents(node)
    return text.getBoundingClientRect().left
  })
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    for (const path of TEST_URLS) {
      test(`${path} aligns the logo, the main heading and the footer`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)

        const logoStart = await measureContentStart(
          page.getByRole('banner').getByRole('link', { name: ASSOCIATION_NAME }),
        )
        const mainHeadingStart = await measureContentStart(
          page.getByRole('main').getByRole('heading', { level: 1 }),
        )
        const footerStart = await measureContentStart(
          page.getByRole('contentinfo').getByRole('heading').first(),
        )

        expect(mainHeadingStart, 'main heading').toBeCloseTo(logoStart, 0)
        expect(footerStart, 'footer').toBeCloseTo(logoStart, 0)
      })
    }
  })
}

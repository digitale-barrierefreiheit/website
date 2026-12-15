/**
 * Checks that the header, the main content and the footer of every page of the built site line up
 * on one grid: the logo, the main heading and the first heading of the footer start at the same
 * distance from the left edge of the screen, on narrow and on wide screens. On paper, the logo, every
 * heading of the main content and the footer start at the left edge of the page.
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

/**
 * Width in CSS pixels of a page of DIN A4 paper, on which the pages are printed.
 */
const PAPER_WIDTH = 794

/**
 * Finds the logo, the headings of the main content and the paragraphs of the footer that do not
 * start at the same distance from the left edge as the main heading. Runs in the browser.
 *
 * @returns Descriptions of the elements in question with their distances from the left edge.
 */
function findIndentedContent(): string[] {
  /**
   * Measures where an image or a text starts horizontally.
   *
   * @param element - Image, or element with a text.
   * @returns Distance of the left edge of the image or text from the left edge of the page in whole
   *   CSS pixels.
   */
  function measureStart(element: Element): number {
    if (element instanceof HTMLImageElement) {
      return Math.round(element.getBoundingClientRect().left)
    }
    const text = document.createRange()
    text.selectNodeContents(element)
    return Math.round(text.getBoundingClientRect().left)
  }

  const contents = [
    ...document.querySelectorAll(
      'a[rel="home"] img, main :is(h1, h2, h3, h4, h5, h6), footer p:first-child',
    ),
  ].filter((element) => element.checkVisibility())
  const mainHeading = document.querySelector('main h1')
  const edge = mainHeading ? measureStart(mainHeading) : 0

  return contents
    .filter((element) => measureStart(element) !== edge)
    .map((element) => {
      const name = (element.getAttribute('alt') ?? element.textContent ?? '')
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 40)
      return `${element.tagName.toLowerCase()} "${name}" starts at ${measureStart(element)}, not ${edge}`
    })
}

test.describe('on paper', () => {
  test.use({ viewport: { width: PAPER_WIDTH, height: 1123 } })

  for (const path of TEST_URLS) {
    test(`${path} starts the logo, its headings and the footer at the same edge`, async ({
      page,
    }) => {
      const response = await page.goto(path, { waitUntil: 'networkidle' })
      expect(response?.status()).toBe(200)
      await page.emulateMedia({ media: 'print' })

      expect(await page.evaluate(findIndentedContent)).toEqual([])
    })
  }
})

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

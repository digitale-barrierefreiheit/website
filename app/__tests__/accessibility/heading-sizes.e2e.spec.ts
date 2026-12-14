/**
 * Checks that the headings of the main content of every page of the built site look like their
 * level: every heading is smaller than every heading of a higher level and larger than the running
 * text. Sighted users then perceive the same structure that screen readers announce, as WCAG
 * success criterion 1.3.1 Info and Relationships requires.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Screen widths in CSS pixels at which the headings are checked: the 320 CSS pixel wide screen of
 * WCAG success criterion 1.4.10 Reflow and the smallest width of each breakpoint of Tailwind CSS up
 * to `xl`, at which the font sizes of the headings change.
 */
const SCREEN_WIDTHS = [320, 640, 768, 1024, 1280] as const

/**
 * Finds the visible headings of the main content of the current page that are not smaller than a
 * heading of a higher level or not larger than the running text. Runs in the browser.
 *
 * @returns A description of every heading that is too large or too small for its level.
 */
function findHeadingsOutOfScale(): string[] {
  const textSize = parseFloat(getComputedStyle(document.body).fontSize)
  const headings = [...document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)')]
    .filter((heading) => heading.checkVisibility())
    .map((heading) => ({
      level: Number(heading.tagName.charAt(1)),
      fontSize: parseFloat(getComputedStyle(heading).fontSize),
      text: heading.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40),
    }))

  const headingsOutOfScale: string[] = []
  for (const heading of headings) {
    const name = `h${heading.level} "${heading.text}" (${heading.fontSize}px)`
    const largerHeading = headings.find(
      (other) => other.level < heading.level && other.fontSize <= heading.fontSize,
    )
    if (largerHeading) {
      headingsOutOfScale.push(
        `${name} is not smaller than h${largerHeading.level} "${largerHeading.text}" (${largerHeading.fontSize}px)`,
      )
    }
    if (heading.fontSize <= textSize) {
      headingsOutOfScale.push(`${name} is not larger than the running text (${textSize}px)`)
    }
  }
  return headingsOutOfScale
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    for (const path of TEST_URLS) {
      test(`${path} shows its headings smaller from level to level`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)

        expect(await page.evaluate(findHeadingsOutOfScale)).toEqual([])
      })
    }
  })
}

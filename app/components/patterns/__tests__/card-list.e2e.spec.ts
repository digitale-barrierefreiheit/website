/**
 * Checks the lists of cards on the pages of the built site at many screen widths: cards of a row
 * are equally wide, and no card stands alone in the last row while the other rows hold several.
 * Lists in the main content whose items all have a heading count as lists of cards.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../../../__tests__/routes'

/**
 * Screen widths in CSS pixels: the narrowest screen and the widths at which the number of columns
 * changes.
 */
const SCREEN_WIDTHS = [320, 640, 768, 1024, 1280, 1600] as const

/**
 * Finds the lists of cards on the current page whose cards are unequally wide in a row, or whose
 * last row holds a single card while another row holds several. Runs in the browser.
 *
 * @returns Descriptions of the problems, each with the heading of the first card of the list.
 */
function findUnbalancedCardRows(): string[] {
  const problems: string[] = []

  for (const list of document.querySelectorAll('main :is(ul, ol)')) {
    const cards = [...list.children].filter(
      (item) => item.tagName === 'LI' && item.checkVisibility(),
    )
    const isListOfCards =
      cards.length > 1 && cards.every((card) => card.querySelector('h1, h2, h3, h4, h5, h6'))
    if (!isListOfCards) {
      continue
    }

    const rows = new Map<number, DOMRect[]>()
    for (const card of cards) {
      const box = card.getBoundingClientRect()
      const top = Math.round(box.top)
      rows.set(top, [...(rows.get(top) ?? []), box])
    }

    const listName = cards[0]?.querySelector('h1, h2, h3, h4, h5, h6')?.textContent?.trim()
    const cardsPerRow = [...rows.values()].map((row) => row.length)
    if (Math.max(...cardsPerRow) > 1 && cardsPerRow.at(-1) === 1) {
      problems.push(`"${listName}" …: one card alone in the last row of ${cardsPerRow.join(', ')}`)
    }
    for (const row of rows.values()) {
      const widths = row.map((box) => Math.round(box.width))
      if (Math.max(...widths) - Math.min(...widths) > 1) {
        problems.push(`"${listName}" …: cards of unequal widths ${widths.join(', ')} in a row`)
      }
    }
  }
  return problems
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    for (const path of TEST_URLS) {
      test(`${path} arranges its cards in balanced rows`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)

        expect(await page.evaluate(findUnbalancedCardRows)).toEqual([])
      })
    }
  })
}

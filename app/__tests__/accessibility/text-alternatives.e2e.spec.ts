/**
 * Checks that the text alternatives of all images on every page of the built site are short: at
 * most 80 characters, which fit on one line of a braille display with 80 cells. A text alternative
 * names what the image contributes to the page; long descriptions of symbolic images hold screen
 * reader and braille users up without adding information.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Most characters that a text alternative may have.
 */
const LONGEST_TEXT_ALTERNATIVE = 80

for (const path of TEST_URLS) {
  test(`${path} has text alternatives of at most ${LONGEST_TEXT_ALTERNATIVE} characters`, async ({
    page,
  }) => {
    await page.goto(path, { waitUntil: 'networkidle' })

    const textAlternatives = await page
      .locator('img[alt]')
      .evaluateAll((images) => images.map((image) => image.getAttribute('alt') ?? ''))

    expect(
      textAlternatives.filter((alternative) => alternative.length > LONGEST_TEXT_ALTERNATIVE),
    ).toEqual([])
  })
}

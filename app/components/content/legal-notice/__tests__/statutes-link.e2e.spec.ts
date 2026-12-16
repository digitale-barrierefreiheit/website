/**
 * Checks the link of the built legal notice to the statutes of the association, the "Satzung" as
 * a PDF file: it states the format and the size of the file and is a target of at least 44 × 44 CSS
 * pixels.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../../__tests__/accessibility/target-size'
import { expectFormatAndSizeInLinkText } from '../../../../__tests__/file-links'

/**
 * Path of the statutes in the folder of static files.
 */
const STATUTES_PATH = '/files/satzung.pdf'

test('the legal notice links to the statutes with their format and size', async ({ page }) => {
  await page.goto('/legal-notice')

  const statutesLink = page.getByRole('main').getByRole('link', { name: /^Satzung\b/ })

  await expect(statutesLink).toHaveAttribute('href', STATUTES_PATH)
  await expectFormatAndSizeInLinkText(statutesLink)
  await expectEnhancedTargetSize(statutesLink)
})

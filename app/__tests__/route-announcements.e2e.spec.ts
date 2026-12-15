/**
 * Checks that screen readers announce the new page when a link loads it in the browser without a
 * full page load. Without the announcement, screen reader users would not notice that the page has
 * changed, because the focus stays where it was.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

/**
 * Desktop screen, on which the links of the primary navigation are shown in a row.
 */
const WIDE_VIEWPORT = { width: 1280, height: 720 }

test.use({ viewport: WIDE_VIEWPORT })

test('following a link announces the title of the new page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })

  await page
    .getByRole('navigation', { name: 'Hauptnavigation' })
    .getByRole('link', { name: 'Wissenswertes' })
    .click()

  await expect(page).toHaveURL('/kb')
  await expect(page.getByRole('status')).toHaveText(
    'Wissenswertes – Digitale Barrierefreiheit e.V.',
  )
})

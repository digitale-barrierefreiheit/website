/**
 * Checks the footer of the pages of the built site: it keeps the provider identification of the
 * association available on paper, too, and its contact links are large enough to hit, as WCAG
 * success criterion 2.5.5 Target Size (Enhanced) asks.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../__tests__/accessibility/target-size'

/**
 * Texts of the links with which visitors contact the association.
 */
const CONTACT_LINKS = ['verein@digitale-barrierefreiheit.org', '0911 477 94 24 - 0'] as const

test('a printed page keeps the provider identification and leaves out the channels', async ({
  page,
}) => {
  await page.goto('/')
  await page.emulateMedia({ media: 'print' })

  const footer = page.getByRole('contentinfo')

  await expect(footer.getByText('Vereinsregister')).toBeVisible()
  await expect(footer.getByText('VR 203143')).toBeVisible()
  await expect(footer.getByText('Vertretungsberechtigte')).toBeVisible()
  await expect(footer.getByRole('heading', { name: 'Unsere App' })).toBeHidden()
  await expect(footer.getByRole('heading', { name: 'Social Media' })).toBeHidden()
})

for (const name of CONTACT_LINKS) {
  test(`the contact link "${name}" is large enough to hit`, async ({ page }) => {
    await page.goto('/')

    await expectEnhancedTargetSize(page.getByRole('contentinfo').getByRole('link', { name }))
  })
}

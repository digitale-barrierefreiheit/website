/**
 * Checks the steps to digital accessibility on the page of the built site that compares providers:
 * they form an ordered list whose items are headed by the names of the steps, so that screen
 * readers convey their order and visitors can jump from step to step.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

/**
 * Names of the steps in their order.
 */
const STEPS = [
  'Bestandsanalyse',
  'Technische Korrektur',
  'Inhaltliche Korrektur',
  'Nachprüfung',
  'Schulung des Teams',
  'Regelmäßige Audits',
] as const

test('the steps are an ordered list headed by their names', async ({ page }) => {
  await page.goto('/kb/accessibility-providers')

  const steps = page
    .getByRole('main')
    .getByRole('list')
    .filter({ has: page.getByRole('heading', { name: STEPS[0] }) })

  expect(await steps.evaluate((list) => list.tagName)).toBe('OL')
  await expect(steps.getByRole('listitem').getByRole('heading', { level: 3 })).toHaveText([
    ...STEPS,
  ])
})

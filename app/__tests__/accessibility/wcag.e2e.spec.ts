/**
 * Checks every page of the built site against the WCAG rules of axe-core of levels A, AA and AAA in
 * light and dark mode, on a wide and on a narrow screen.
 *
 * @module
 */
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Tags of the axe-core rules that every page MUST pass: the WCAG 2.0, 2.1 and 2.2 success criteria
 * of levels A and AA, the success criteria of level AAA that axe-core checks, such as a contrast of
 * at least 7:1, and the best practices for the page structure, such as exactly one `<h1>`.
 */
const REQUIRED_RULE_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag2aaa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
  'best-practice',
]

/**
 * Best-practice rules that are not checked. `landmark-complementary-is-top-level` is excluded
 * because the layout pattern `ContentWithRightAside` intentionally places `<aside>` inside
 * `<main>`, which HTML and ARIA allow.
 */
const EXCLUDED_RULES = ['landmark-complementary-is-top-level']

/**
 * Violation of an axe-core rule, as reported by `AxeBuilder.analyze`.
 */
type Violation = Awaited<ReturnType<AxeBuilder['analyze']>>['violations'][number]

/**
 * Color schemes the pages MUST be accessible in.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Screen sizes the pages MUST be accessible on: a desktop screen and the 320 CSS pixel wide
 * screen of WCAG success criterion 1.4.10 Reflow.
 */
const VIEWPORTS = [
  { name: 'wide', width: 1280, height: 720 },
  { name: 'narrow', width: 320, height: 640 },
] as const

/**
 * Describes an axe-core violation in one line, so that a failing test names the rule, its impact
 * and the affected elements.
 *
 * @param violation - Violation reported by axe-core.
 * @returns Rule ID, impact, help text and CSS selectors of the affected elements.
 */
function describeViolation(violation: Violation): string {
  const elements = violation.nodes.map((node) => node.target.join(' ')).join(', ')
  return `${violation.id} (${violation.impact}): ${violation.help} – ${elements}`
}

for (const colorScheme of COLOR_SCHEMES) {
  for (const viewport of VIEWPORTS) {
    test.describe(`${colorScheme} mode on a ${viewport.name} screen`, () => {
      test.use({ colorScheme, viewport: { width: viewport.width, height: viewport.height } })

      for (const path of TEST_URLS) {
        test(`${path} violates no WCAG rule`, async ({ page }) => {
          const response = await page.goto(path, { waitUntil: 'networkidle' })
          expect(response?.status()).toBe(200)

          const results = await new AxeBuilder({ page })
            .withTags(REQUIRED_RULE_TAGS)
            .disableRules(EXCLUDED_RULES)
            .analyze()

          expect(results.violations.map(describeViolation)).toEqual([])
        })
      }
    })
  }
}

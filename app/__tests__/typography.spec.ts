/**
 * Checks that the templates of all Vue components follow German typography: a dash is a dash and
 * not a hyphen, a narrow no-break space stands between a number and its percent sign, and
 * quotations use German quotation marks. Template expressions and bound attributes are left out,
 * because they hold TypeScript.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readStaticMarkup, VUE_FILES } from './vue-components'

/**
 * Components with legal texts, which the association provides and agents do not change, as
 * AGENTS.md requires. Their typography is up to the association.
 */
const LEGAL_TEXTS = new Set(['components/layout/Footer.vue'])

/**
 * Typographic mistakes, each with the rule that it breaks.
 */
const TYPOGRAPHIC_MISTAKES = [
  { pattern: /(?:^|\s)-(?:\s|$)/, rule: 'a dash is written as &ndash;, not as a hyphen' },
  { pattern: /\d%/, rule: 'a number and its percent sign are separated by &#x202F;' },
  { pattern: /&quot;/, rule: 'quotations use the German quotation marks &bdquo; and &ldquo;' },
] as const

/**
 * Finds the lines of the template of a component that break a rule of German typography.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns The lines in question, trimmed and each with the rule that it breaks, or none if the
 *   component has no template.
 */
function findTypographicMistakes(path: string): string[] {
  return readStaticMarkup(path)
    .split('\n')
    .flatMap((line) =>
      TYPOGRAPHIC_MISTAKES.filter(({ pattern }) => pattern.test(line)).map(
        ({ rule }) => `${line.trim()} (${rule})`,
      ),
    )
}

describe('Vue components', () => {
  it.each(VUE_FILES.filter((path) => !LEGAL_TEXTS.has(path)))(
    '%s follows German typography',
    (path) => {
      expect(findTypographicMistakes(path)).toEqual([])
    },
  )
})

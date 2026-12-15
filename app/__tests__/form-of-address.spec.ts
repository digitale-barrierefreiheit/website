/**
 * Checks that the templates of all Vue components address the reader informally with "du", as
 * AGENTS.md requires. Quotations are left out, because they keep the words of their source, and
 * so are texts that address businesses.
 * Formal pronouns at the start of a sentence cannot be told apart from "sie" (they), so the test
 * finds them only within a sentence.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readStaticMarkup, VUE_FILES } from './vue-components'

/**
 * Components that address businesses rather than readers, e.g. providers of accessibility audits,
 * and therefore keep the formal "Sie", as AGENTS.md allows.
 */
const ADDRESSING_BUSINESSES = new Set([
  'components/content/knowledge-base/accessibility-providers/Heading.vue',
])

/**
 * Quotations in markup: block quotations and inline quotations with their content.
 */
const QUOTATION = /<(blockquote|q)\b[\s\S]*?<\/\1>/g

/**
 * Formal pronoun of address ("Sie", "Ihnen", "Ihr", "Ihre", …) within a sentence, after a word
 * that ends in a lowercase letter or an HTML entity, with that word for context.
 */
const FORMAL_PRONOUN_WITHIN_SENTENCE = /\S*[a-z;,]\s+(?:Sie|Ihnen|Ihr(?:e|em|en|er|es)?)\b/g

/**
 * Finds formal address outside of quotations in the template of a component.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns The formal pronouns found, each with the word before it, or none.
 */
function findFormalAddress(path: string): string[] {
  const markup = readStaticMarkup(path).replace(QUOTATION, '')
  return [...markup.matchAll(FORMAL_PRONOUN_WITHIN_SENTENCE)].map(([match]) =>
    match.replace(/\s+/g, ' '),
  )
}

describe('Vue components', () => {
  it.each(VUE_FILES.filter((path) => !ADDRESSING_BUSINESSES.has(path)))(
    '%s addresses the reader with "du"',
    (path) => {
      expect(findFormalAddress(path)).toEqual([])
    },
  )
})

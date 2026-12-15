/**
 * Checks that the templates of all Vue components write characters outside of ASCII, such as
 * German umlauts, as HTML entities, as AGENTS.md requires for markup. Template expressions and
 * bound attributes are left out, because they hold TypeScript, in which entities are not decoded.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readStaticMarkup, VUE_FILES } from './vue-components'

/**
 * Character outside of ASCII.
 */
const NON_ASCII_CHARACTER = /[^\x00-\x7F]/

/**
 * Finds the lines of the template of a component with characters outside of ASCII in markup.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns The lines in question, trimmed, or none if the component has no template.
 */
function findNonAsciiMarkup(path: string): string[] {
  return readStaticMarkup(path)
    .split('\n')
    .filter((line) => NON_ASCII_CHARACTER.test(line))
    .map((line) => line.trim())
}

describe('Vue components', () => {
  it.each(VUE_FILES)('%s writes characters outside of ASCII as HTML entities', (path) => {
    expect(findNonAsciiMarkup(path)).toEqual([])
  })
})

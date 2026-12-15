/**
 * Checks that every Vue component has a `<script setup lang="ts">` block that starts with the doc
 * comment of the component, as the conventions in `AGENTS.md` require.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readComponent, VUE_FILES } from './vue-components'

/**
 * Opening tag of the `<script setup lang="ts">` block of a Vue single-file component, in any order
 * of its attributes, with the white space after it.
 */
const SETUP_SCRIPT_OPENING_TAG = /<script\b(?=[^>]*\bsetup\b)(?=[^>]*\blang="ts")[^>]*>\s*/

/**
 * Checks whether a component has a `<script setup lang="ts">` block that starts with a doc
 * comment.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns Whether the block exists and starts with a doc comment.
 */
function startsSetupScriptWithDocComment(path: string): boolean {
  const source = readComponent(path)
  const openingTag = SETUP_SCRIPT_OPENING_TAG.exec(source)
  return openingTag !== null && source.startsWith('/**', openingTag.index + openingTag[0].length)
}

describe('Vue components', () => {
  it.each(VUE_FILES)('%s starts its setup script with its doc comment', (path) => {
    expect(startsSetupScriptWithDocComment(path)).toBe(true)
  })
})

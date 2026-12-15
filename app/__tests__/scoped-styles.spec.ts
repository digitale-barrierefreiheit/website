/**
 * Checks that every Vue component scopes its styles, as the styling conventions in `AGENTS.md`
 * require, so that the styles of one component cannot change the look of another.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readComponent, VUE_FILES } from './vue-components'

/**
 * Opening tag of a `<style>` block of a Vue single-file component, e.g. `<style scoped>`.
 */
const STYLE_OPENING_TAG = /<style\b[^>]*>/g

/**
 * The `scoped` attribute of a `<style>` opening tag.
 */
const SCOPED_ATTRIBUTE = /\sscoped\b/

/**
 * Finds the `<style>` blocks of a Vue component whose styles apply to the whole page.
 *
 * @param path - Path of the Vue single-file component, relative to the folder of the application.
 * @returns Opening tags of the `<style>` blocks without the `scoped` attribute.
 */
function findUnscopedStyleTags(path: string): string[] {
  const source = readComponent(path)
  return [...source.matchAll(STYLE_OPENING_TAG)]
    .map(([openingTag]) => openingTag)
    .filter((openingTag) => !SCOPED_ATTRIBUTE.test(openingTag))
}

describe('Vue components', () => {
  it.each(VUE_FILES)('%s scopes its styles', (path) => {
    expect(findUnscopedStyleTags(path)).toEqual([])
  })
})

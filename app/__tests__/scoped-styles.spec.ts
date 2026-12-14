/**
 * Checks that every Vue component scopes its styles, as the styling conventions in `AGENTS.md`
 * require, so that the styles of one component cannot change the look of another.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Folder of the application with all Vue components, layouts and pages.
 */
const APP_DIRECTORY = resolve(import.meta.dirname, '..')

/**
 * Paths of all Vue single-file components of the application, relative to {@link APP_DIRECTORY}.
 */
const VUE_FILES = readdirSync(APP_DIRECTORY, { recursive: true, encoding: 'utf8' }).filter((path) =>
  path.endsWith('.vue'),
)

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
 * @param path - Path of the Vue single-file component, relative to {@link APP_DIRECTORY}.
 * @returns Opening tags of the `<style>` blocks without the `scoped` attribute.
 */
function findUnscopedStyleTags(path: string): string[] {
  const source = readFileSync(join(APP_DIRECTORY, path), 'utf8')
  return [...source.matchAll(STYLE_OPENING_TAG)]
    .map(([openingTag]) => openingTag)
    .filter((openingTag) => !SCOPED_ATTRIBUTE.test(openingTag))
}

describe('Vue components', () => {
  it.each(VUE_FILES)('%s scopes its styles', (path) => {
    expect(findUnscopedStyleTags(path)).toEqual([])
  })
})

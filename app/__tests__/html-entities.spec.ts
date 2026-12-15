/**
 * Checks that the templates of all Vue components write characters outside of ASCII, such as
 * German umlauts, as HTML entities, as AGENTS.md requires for markup. Template expressions and
 * bound attributes are left out, because they hold TypeScript, in which entities are not decoded.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { readComponent, VUE_FILES } from './vue-components'

/**
 * Template of a Vue component: everything between the `<template>` and `</template>` tags at the
 * start of a line, which nested templates, being indented, do not end.
 */
const TEMPLATE_BLOCK = /^<template>$([\s\S]*?)^<\/template>$/m

/**
 * TypeScript in a template: expressions in double curly braces and the values of bound attributes,
 * directives and event handlers.
 */
const TYPESCRIPT_IN_TEMPLATE = /\{\{[\s\S]*?\}\}|\s(?::|@|v-[\w-]+)[\w.:-]*(?:="[^"]*")?/g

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
  const template = TEMPLATE_BLOCK.exec(readComponent(path))?.[1] ?? ''
  return template
    .replace(TYPESCRIPT_IN_TEMPLATE, '')
    .split('\n')
    .filter((line) => NON_ASCII_CHARACTER.test(line))
    .map((line) => line.trim())
}

describe('Vue components', () => {
  it.each(VUE_FILES)('%s writes characters outside of ASCII as HTML entities', (path) => {
    expect(findNonAsciiMarkup(path)).toEqual([])
  })
})

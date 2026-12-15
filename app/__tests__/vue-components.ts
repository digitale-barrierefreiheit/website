/**
 * Vue single-file components of the application, for the tests of the conventions that every
 * component follows.
 *
 * @module
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Folder of the application with all Vue components, layouts and pages.
 */
const APP_DIRECTORY = resolve(import.meta.dirname, '..')

/**
 * Paths of all Vue single-file components of the application, relative to the folder of the
 * application.
 */
export const VUE_FILES = readdirSync(APP_DIRECTORY, { recursive: true, encoding: 'utf8' }).filter(
  (path) => path.endsWith('.vue'),
)

/**
 * Reads the source code of a Vue single-file component.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns The source code of the component.
 * @throws If the file cannot be read.
 */
export function readComponent(path: string): string {
  return readFileSync(join(APP_DIRECTORY, path), 'utf8')
}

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
 * Reads the static markup of the template of a Vue single-file component, without template
 * expressions and bound attributes, which hold TypeScript.
 *
 * @param path - Path of the component, relative to the folder of the application.
 * @returns The static markup of the template, or an empty string if the component has none.
 * @throws If the file cannot be read.
 */
export function readStaticMarkup(path: string): string {
  const template = TEMPLATE_BLOCK.exec(readComponent(path))?.[1] ?? ''
  return template.replace(TYPESCRIPT_IN_TEMPLATE, '')
}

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

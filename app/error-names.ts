/**
 * Names of errors in plain German, which the error page shows in its main heading and in the title
 * of the page.
 *
 * @module
 */

/**
 * HTTP status code of a page that does not exist.
 */
export const NOT_FOUND = 404

/**
 * Names an error for visitors.
 *
 * @param status - HTTP status code of the error.
 * @returns `Seite nicht gefunden` for a page that does not exist, otherwise the general
 *   `Ein Fehler ist aufgetreten`.
 */
export function nameError(status: number): string {
  return status === NOT_FOUND ? 'Seite nicht gefunden' : 'Ein Fehler ist aufgetreten'
}

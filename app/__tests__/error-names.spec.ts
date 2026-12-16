/**
 * Checks the names of errors that the error page shows to visitors.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { nameError } from '../error-names'

describe('nameError', () => {
  it('names a page that does not exist', () => {
    expect(nameError(404)).toBe('Seite nicht gefunden')
  })

  it('names every other error in general words', () => {
    expect(nameError(500)).toBe('Ein Fehler ist aufgetreten')
  })
})

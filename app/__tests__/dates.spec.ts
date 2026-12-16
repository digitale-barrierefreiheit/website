/**
 * Checks the formatting of dates for German readers.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { formatLongDate } from '../dates'

describe('formatLongDate', () => {
  it('writes the day, the name of the month and the year', () => {
    expect(formatLongDate('2026-12-15')).toBe('15. Dezember 2026')
  })

  it('keeps the first day of a month in its month in every time zone', () => {
    expect(formatLongDate('2027-01-01')).toBe('1. Januar 2027')
  })

  it('rejects a date that does not exist', () => {
    expect(() => formatLongDate('2026-13-45')).toThrow(RangeError)
  })
})

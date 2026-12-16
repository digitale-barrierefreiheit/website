/**
 * Formatting of dates for German readers.
 *
 * @module
 */

/** Writes a date with the day, the name of the month and the year in German, independent of the time zone. */
const LONG_DATE_FORMAT = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

/**
 * Writes a calendar date in its long German form, e.g. "15. Dezember 2026".
 *
 * @param isoDate - Calendar date in the form YYYY-MM-DD.
 * @returns The day, the name of the month and the year.
 * @throws {RangeError} If the text cannot be read as a date.
 */
export function formatLongDate(isoDate: string): string {
  return LONG_DATE_FORMAT.format(new Date(`${isoDate}T00:00:00Z`))
}

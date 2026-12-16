/**
 * Checks the results of the conformance report of the website: it rates every success criterion of
 * WCAG 2.2 exactly once at its level, explains every rating and uses the terms of the VPAT® only as
 * the template allows.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import {
  CONFORMANCE_LEVEL_NAMES,
  EN_301_549_RESULTS,
  REPORT_DATE,
  WCAG_RESULTS,
  type CriterionResult,
} from '../conformance-report'

/**
 * Numbers of the success criteria of WCAG 2.2 by their level, as the recommendation of the W3C
 * lists them. 4.1.1 Parsing is obsolete since WCAG 2.2, but conformance reports still list it for
 * WCAG 2.0 and 2.1.
 */
const WCAG_22_CRITERIA = {
  A: [
    '1.1.1',
    '1.2.1',
    '1.2.2',
    '1.2.3',
    '1.3.1',
    '1.3.2',
    '1.3.3',
    '1.4.1',
    '1.4.2',
    '2.1.1',
    '2.1.2',
    '2.1.4',
    '2.2.1',
    '2.2.2',
    '2.3.1',
    '2.4.1',
    '2.4.2',
    '2.4.3',
    '2.4.4',
    '2.5.1',
    '2.5.2',
    '2.5.3',
    '2.5.4',
    '3.1.1',
    '3.2.1',
    '3.2.2',
    '3.2.6',
    '3.3.1',
    '3.3.2',
    '3.3.7',
    '4.1.1',
    '4.1.2',
  ],
  AA: [
    '1.2.4',
    '1.2.5',
    '1.3.4',
    '1.3.5',
    '1.4.3',
    '1.4.4',
    '1.4.5',
    '1.4.10',
    '1.4.11',
    '1.4.12',
    '1.4.13',
    '2.4.5',
    '2.4.6',
    '2.4.7',
    '2.4.11',
    '2.5.7',
    '2.5.8',
    '3.1.2',
    '3.2.3',
    '3.2.4',
    '3.3.3',
    '3.3.4',
    '3.3.8',
    '4.1.3',
  ],
  AAA: [
    '1.2.6',
    '1.2.7',
    '1.2.8',
    '1.2.9',
    '1.3.6',
    '1.4.6',
    '1.4.7',
    '1.4.8',
    '1.4.9',
    '2.1.3',
    '2.2.3',
    '2.2.4',
    '2.2.5',
    '2.2.6',
    '2.3.2',
    '2.3.3',
    '2.4.8',
    '2.4.9',
    '2.4.10',
    '2.4.12',
    '2.4.13',
    '2.5.5',
    '2.5.6',
    '3.1.3',
    '3.1.4',
    '3.1.5',
    '3.1.6',
    '3.2.5',
    '3.3.5',
    '3.3.6',
    '3.3.9',
  ],
} as const

/**
 * Compares the numbers of two criteria part by part, e.g. 1.4.10 after 1.4.9.
 *
 * @param first - Number of the first criterion.
 * @param second - Number of the second criterion.
 * @returns A negative number if the first criterion comes first, a positive number if the second
 *   one does, and 0 if both are the same.
 */
function compareCriterionNumbers(first: string, second: string): number {
  return first.localeCompare(second, 'en', { numeric: true })
}

/**
 * Finds the results whose explanation is missing.
 *
 * @param results - Results of the report.
 * @returns The numbers of the criteria whose result has no remarks.
 */
function findUnexplainedResults(results: readonly CriterionResult[]): string[] {
  return results.filter(({ remarks }) => remarks.trim() === '').map(({ id }) => id)
}

describe('WCAG_RESULTS', () => {
  it.each(Object.entries(WCAG_22_CRITERIA))('rates every criterion of level %s', (level, ids) => {
    const ratedIds = WCAG_RESULTS.filter((result) => result.level === level).map(({ id }) => id)

    expect(ratedIds.sort(compareCriterionNumbers)).toEqual([...ids].sort(compareCriterionNumbers))
  })

  it('rates every criterion only once, in the order of WCAG', () => {
    const ids = WCAG_RESULTS.map(({ id }) => id)

    expect(ids).toEqual([...new Set(ids)].sort(compareCriterionNumbers))
  })

  it('explains every rating', () => {
    expect(findUnexplainedResults(WCAG_RESULTS)).toEqual([])
  })

  it('leaves only criteria of level AAA unevaluated, as the VPAT® allows', () => {
    expect(
      WCAG_RESULTS.filter(
        ({ level, conformance }) => conformance === 'not-evaluated' && level !== 'AAA',
      ),
    ).toEqual([])
  })

  it('names every criterion', () => {
    expect(WCAG_RESULTS.filter(({ name }) => name.trim() === '')).toEqual([])
  })
})

describe('EN_301_549_RESULTS', () => {
  it('rates every clause only once, in the order of the standard', () => {
    const ids = EN_301_549_RESULTS.map(({ id }) => id)

    expect(ids).toEqual([...new Set(ids)].sort(compareCriterionNumbers))
  })

  it('rates all functional performance statements of clause 4', () => {
    expect(
      EN_301_549_RESULTS.filter(({ id }) => id.startsWith('4.2.')).map(({ id }) => id),
    ).toEqual([
      '4.2.1',
      '4.2.2',
      '4.2.3',
      '4.2.4',
      '4.2.5',
      '4.2.6',
      '4.2.7',
      '4.2.8',
      '4.2.9',
      '4.2.10',
      '4.2.11',
    ])
  })

  it('explains every rating', () => {
    expect(findUnexplainedResults(EN_301_549_RESULTS)).toEqual([])
  })

  it('does not leave clauses unevaluated', () => {
    expect(EN_301_549_RESULTS.filter(({ conformance }) => conformance === 'not-evaluated')).toEqual(
      [],
    )
  })
})

describe('CONFORMANCE_LEVEL_NAMES', () => {
  it('names the conformance levels of the VPAT® in German', () => {
    expect(CONFORMANCE_LEVEL_NAMES).toEqual({
      supports: 'Unterstützt',
      'partially-supports': 'Teilweise unterstützt',
      'does-not-support': 'Nicht unterstützt',
      'not-applicable': 'Nicht anwendbar',
      'not-evaluated': 'Nicht bewertet',
    })
  })
})

describe('REPORT_DATE', () => {
  it('is a valid date in ISO 8601 format', () => {
    expect(REPORT_DATE).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    expect(Number.isNaN(Date.parse(REPORT_DATE))).toBe(false)
  })
})

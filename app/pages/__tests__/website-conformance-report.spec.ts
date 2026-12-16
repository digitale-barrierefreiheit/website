/**
 * Checks the conformance report of the website, which follows the structure of the VPAT® 2.5Rev
 * EU without a lead or an introduction: it states its date, explains the terms of its ratings,
 * rates every criterion of WCAG 2.2 and every clause of EN 301 549 in tables named by their
 * headings and names the owner of the trademark VPAT®.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import {
  CONFORMANCE_LEVEL_NAMES,
  EN_301_549_RESULTS,
  REPORT_DATE,
  WCAG_RESULTS,
} from '~/conformance-report'
import WebsiteConformanceReportPage from '../accessibility-statement/conformance-reports/website.vue'
import { findSection, readText } from '../../__tests__/page-sections'

/**
 * Names of the tables of the report, in their order.
 */
const TABLE_NAMES = [
  'Tabelle 1: Erfolgskriterien der Stufe A',
  'Tabelle 2: Erfolgskriterien der Stufe AA',
  'Tabelle 3: Erfolgskriterien der Stufe AAA',
  'Tabelle 4: Anforderungen der EN 301 549',
] as const

describe('conformance report of the website', () => {
  it('shows nothing but its title in its header', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)

    expect(readText(page.get('h1').element)).toBe('Konformitätsbericht der Website')
    expect(page.get('header').findAll('p')).toHaveLength(0)
  })

  it('states the date of the report', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)

    expect(page.find(`time[datetime="${REPORT_DATE}"]`).exists()).toBe(true)
  })

  it('explains the terms of its ratings', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)
    const terms = findSection(page.element, 'Begriffe')

    expect([...terms.querySelectorAll('dt')].map(readText)).toEqual(
      Object.values(CONFORMANCE_LEVEL_NAMES),
    )
  })

  it('names its tables by their headings', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)

    expect(
      page
        .findAll('table')
        .map((table) =>
          readText(page.element.querySelector(`[id="${table.attributes('aria-labelledby')}"]`)),
        ),
    ).toEqual(TABLE_NAMES)
  })

  it('rates every criterion of WCAG 2.2 and every clause of EN 301 549 in a row of its own', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)

    expect(page.findAll('tbody tr')).toHaveLength(WCAG_RESULTS.length + EN_301_549_RESULTS.length)
  })

  it('names the owner of the trademark VPAT®', async () => {
    const page = await mountSuspended(WebsiteConformanceReportPage)

    expect(readText(findSection(page.element, 'Rechtliche Hinweise'))).toContain(
      'Information Technology Industry Council',
    )
  })
})

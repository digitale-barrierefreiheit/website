/**
 * Checks the table of the conformance report of the website: a table named by its heading, whose
 * rows name each criterion with its level and state its conformance and the remarks on it.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import type { WcagResult } from '~/conformance-report'
import ConformanceTable from '../ConformanceTable.vue'

/**
 * Results of two criteria, as the report rates them.
 */
const RESULTS: WcagResult[] = [
  {
    id: '1.1.1',
    name: 'Nicht-Text-Inhalt',
    level: 'A',
    conformance: 'partially-supports',
    remarks: 'Das Logo im PDF hat keinen Alternativtext.',
  },
  {
    id: '1.2.1',
    name: 'Reine Audio- und Videoinhalte (aufgezeichnet)',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Audio- oder Videoinhalte.',
  },
]

/**
 * Mounts the table with the results of two criteria under its heading.
 *
 * @returns The rendered table with its heading.
 */
async function mountWithResults() {
  return mountSuspended(ConformanceTable, {
    props: { results: RESULTS },
    slots: { title: () => 'Tabelle 1: Erfolgskriterien der Stufe A' },
  })
}

describe('ConformanceTable', () => {
  it('names the table by its heading, below the heading of its section', async () => {
    const table = await mountWithResults()
    const heading = table.get('h3')

    expect(heading.text()).toBe('Tabelle 1: Erfolgskriterien der Stufe A')
    expect(table.get('table').attributes('aria-labelledby')).toBe(heading.attributes('id'))
  })

  it('names its columns', async () => {
    const table = await mountWithResults()

    expect(table.findAll('thead th[scope="col"]').map((header) => header.text())).toEqual([
      'Kriterium',
      'Konformität',
      'Bemerkungen',
    ])
  })

  it('names each criterion with its level in the header of its row', async () => {
    const table = await mountWithResults()

    expect(table.findAll('tbody th[scope="row"]').map((header) => header.text())).toEqual([
      '1.1.1 Nicht-Text-Inhalt (Stufe A)',
      '1.2.1 Reine Audio- und Videoinhalte (aufgezeichnet) (Stufe A)',
    ])
  })

  it('states the conformance of each criterion and the remarks on it', async () => {
    const table = await mountWithResults()

    expect(
      table.findAll('tbody tr').map((row) => row.findAll('td').map((cell) => cell.text())),
    ).toEqual([
      ['Teilweise unterstützt', 'Das Logo im PDF hat keinen Alternativtext.'],
      ['Nicht anwendbar', 'Die Website enthält keine Audio- oder Videoinhalte.'],
    ])
  })
})

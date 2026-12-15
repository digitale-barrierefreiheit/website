/**
 * Checks the design pattern `ScrollableTable`: it shows its table in a region that keyboard users
 * can reach and that the heading above the table names, together with a hint on how to see all
 * columns.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import ScrollableTable from '../ScrollableTable.vue'

/**
 * Hint on how to see all columns, as a page passes it to the pattern.
 */
const SCROLL_HINT = 'Scrolle oder wische seitlich, um alle Spalten zu sehen.'

/**
 * Mounts the pattern with a table of one cell, named by a heading with the ID `table-heading`.
 *
 * @returns The rendered pattern.
 */
async function mountWithTable() {
  return mountSuspended(ScrollableTable, {
    props: { labelledBy: 'table-heading', scrollHint: SCROLL_HINT },
    slots: {
      default: () =>
        h('table', { 'aria-labelledby': 'table-heading' }, [
          h('tbody', [h('tr', [h('td', 'Zelle')])]),
        ]),
    },
  })
}

describe('ScrollableTable', () => {
  it('shows the table in a region that the heading above it names', async () => {
    const pattern = await mountWithTable()
    const region = pattern.get('[role="region"]')

    expect(region.attributes('aria-labelledby')).toBe('table-heading')
    expect(region.find('table').exists()).toBe(true)
  })

  it('lets keyboard users reach the region to scroll it', async () => {
    const pattern = await mountWithTable()

    expect(pattern.get('[role="region"]').attributes('tabindex')).toBe('0')
  })

  it('explains how to see all columns outside of the region', async () => {
    const pattern = await mountWithTable()

    expect(pattern.text()).toContain(SCROLL_HINT)
    expect(pattern.get('[role="region"]').text()).not.toContain(SCROLL_HINT)
  })
})

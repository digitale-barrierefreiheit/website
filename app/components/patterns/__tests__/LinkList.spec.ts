/**
 * Checks the design pattern `LinkList`: it presents links that stand on their own, outside of a
 * sentence, as the items of a list, so that screen readers announce how many links follow.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import LinkList from '../LinkList.vue'

/**
 * Targets of the links that the test passes to the pattern, in their order.
 */
const LINK_TARGETS = ['https://example.org/first', 'https://example.org/second'] as const

describe('LinkList', () => {
  it('presents its links as the items of a list', async () => {
    const pattern = await mountSuspended(LinkList, {
      slots: {
        default: () =>
          LINK_TARGETS.map((target) => h('li', [h('a', { href: target }, `Link zu ${target}`)])),
      },
    })

    expect(pattern.element.tagName).toBe('UL')
    expect(pattern.findAll('ul > li > a').map((link) => link.attributes('href'))).toEqual(
      LINK_TARGETS,
    )
  })
})

/**
 * Checks the layout pattern `ContentWithRightAside`: it shows the text of a section and the
 * additions to it, without turning the additions into a complementary landmark of their own.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import ContentWithRightAside from '../ContentWithRightAside.vue'

/**
 * Mounts the layout pattern with a paragraph as its text and an image as its addition.
 *
 * @returns The rendered layout pattern.
 */
async function mountWithTextAndImage() {
  return mountSuspended(ContentWithRightAside, {
    slots: {
      default: () => h('p', 'Text des Abschnitts'),
      aside: () => h('img', { src: '/bild.webp', alt: 'Symbolbild' }),
    },
  })
}

describe('ContentWithRightAside', () => {
  it('shows the text of the section', async () => {
    const section = await mountWithTextAndImage()

    expect(section.get('p').text()).toBe('Text des Abschnitts')
  })

  it('shows the addition with its text alternative', async () => {
    const section = await mountWithTextAndImage()

    expect(section.get('img').attributes('alt')).toBe('Symbolbild')
  })

  it('creates no complementary landmark', async () => {
    const section = await mountWithTextAndImage()

    expect(section.findAll('aside, [role="complementary"]')).toHaveLength(0)
  })
})

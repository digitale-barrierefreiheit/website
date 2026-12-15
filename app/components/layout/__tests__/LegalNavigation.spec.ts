/**
 * Checks the navigation in the footer that leads to the legal information and to the service pages
 * of the website: a named navigation landmark with links to the provider identification, the
 * privacy policy, the accessibility statement and its feedback mechanism, and the sitemap.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LegalNavigation from '../LegalNavigation.vue'

/**
 * Links that the navigation MUST offer, with their texts and targets, in their order.
 */
const EXPECTED_LINKS = [
  { text: 'Impressum', href: '/legal-notice' },
  { text: 'Datenschutzerklärung', href: '/privacy-policy' },
  { text: 'Erklärung zur Barrierefreiheit', href: '/accessibility-statement' },
  { text: 'Barriere melden', href: '/accessibility-statement#feedback' },
  { text: 'Seitenübersicht', href: '/sitemap' },
] as const

describe('LegalNavigation', () => {
  it('is a navigation landmark with a name of its own', async () => {
    const navigation = await mountSuspended(LegalNavigation)

    expect(navigation.get('nav').attributes('aria-label')).toBe('Service und Rechtliches')
  })

  it('links to the legal information and the service pages', async () => {
    const navigation = await mountSuspended(LegalNavigation)

    expect(
      navigation.findAll('a').map((link) => ({ text: link.text(), href: link.attributes('href') })),
    ).toEqual(EXPECTED_LINKS)
  })

  it('lists its links', async () => {
    const navigation = await mountSuspended(LegalNavigation)

    expect(navigation.findAll('ul > li > a')).toHaveLength(EXPECTED_LINKS.length)
  })
})

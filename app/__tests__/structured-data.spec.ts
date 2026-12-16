/**
 * Checks the structured data from which search engines learn who runs the website and where a page
 * lies in it.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import {
  createBreadcrumbList,
  createOrganization,
  createWebSite,
  ORGANIZATION_ID,
  toJsonLd,
} from '../structured-data'

describe('createOrganization', () => {
  it('describes the association as a non-governmental organization under its name', () => {
    expect(createOrganization('/_nuxt/logo_light.svg')).toMatchObject({
      '@type': 'NGO',
      '@id': ORGANIZATION_ID,
      name: 'Digitale Barrierefreiheit e.V.',
      legalName: 'Digitale Barrierefreiheit e.V.',
      url: 'https://digitale-barrierefreiheit.org/',
    })
  })

  it('names the absolute address of the logo of the association', () => {
    expect(createOrganization('/_nuxt/logo_light.svg').logo).toBe(
      'https://digitale-barrierefreiheit.org/_nuxt/logo_light.svg',
    )
  })
})

describe('createWebSite', () => {
  it('names the website, its language and the association as its publisher', () => {
    expect(createWebSite()).toEqual({
      '@type': 'WebSite',
      '@id': 'https://digitale-barrierefreiheit.org/#website',
      name: 'Digitale Barrierefreiheit e.V.',
      url: 'https://digitale-barrierefreiheit.org/',
      inLanguage: 'de',
      publisher: { '@id': ORGANIZATION_ID },
    })
  })
})

describe('createBreadcrumbList', () => {
  it('lists the pages of a trail in their order with their names and canonical addresses', () => {
    expect(
      createBreadcrumbList([
        { name: 'Startseite', path: '/' },
        { name: 'Wissenswertes', path: '/kb' },
        { name: 'Overlay-Tools', path: '/kb/overlay-tools' },
      ]),
    ).toEqual({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: 'https://digitale-barrierefreiheit.org/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Wissenswertes',
          item: 'https://digitale-barrierefreiheit.org/kb',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Overlay-Tools',
          item: 'https://digitale-barrierefreiheit.org/kb/overlay-tools',
        },
      ],
    })
  })
})

describe('toJsonLd', () => {
  it('puts the nodes into one graph in the vocabulary of schema.org', () => {
    expect(JSON.parse(toJsonLd([{ '@type': 'WebSite' }, { '@type': 'NGO' }]))).toEqual({
      '@context': 'https://schema.org',
      '@graph': [{ '@type': 'WebSite' }, { '@type': 'NGO' }],
    })
  })

  it('escapes angle brackets, so that no text ends the script element early', () => {
    const jsonLd = toJsonLd([{ '@type': 'Thing', name: '</script><script>' }])

    expect(jsonLd).not.toContain('<')
    expect(JSON.parse(jsonLd)['@graph'][0].name).toBe('</script><script>')
  })
})

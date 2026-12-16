/**
 * Checks the addresses of the website, under which search engines index its pages and social
 * networks load its files.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { toAbsoluteUrl, toCanonicalUrl } from '../site'

describe('toCanonicalUrl', () => {
  it('turns the path of the home page into the address of the website', () => {
    expect(toCanonicalUrl('/')).toBe('https://digitale-barrierefreiheit.org/')
  })

  it('turns the path of a page into its absolute address', () => {
    expect(toCanonicalUrl('/kb/overlay-tools')).toBe(
      'https://digitale-barrierefreiheit.org/kb/overlay-tools',
    )
  })

  it('leaves out a slash at the end of the path, as the static web app does', () => {
    expect(toCanonicalUrl('/kb/')).toBe('https://digitale-barrierefreiheit.org/kb')
  })
})

describe('toAbsoluteUrl', () => {
  it('turns the path of a file into its absolute address', () => {
    expect(toAbsoluteUrl('/_nuxt/logo_light.svg')).toBe(
      'https://digitale-barrierefreiheit.org/_nuxt/logo_light.svg',
    )
  })

  it('moves the address of a file on the host that serves the page in the browser to the website', () => {
    expect(toAbsoluteUrl('http://127.0.0.1:4280/_nuxt/logo_light.svg')).toBe(
      'https://digitale-barrierefreiheit.org/_nuxt/logo_light.svg',
    )
  })

  it('keeps the query and the fragment of the address', () => {
    expect(toAbsoluteUrl('http://127.0.0.1:4280/kb?ansicht=druck#anbieter')).toBe(
      'https://digitale-barrierefreiheit.org/kb?ansicht=druck#anbieter',
    )
  })
})

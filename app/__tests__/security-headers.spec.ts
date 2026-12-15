/**
 * Checks the security headers that Azure Static Web Apps sends with every response: a content
 * security policy that lets browsers load resources only from the website itself, as the privacy
 * rules of the project require, and that forbids other websites to embed it, which protects
 * visitors from clickjacking.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { CONTENT_SECURITY_POLICY, SECURITY_HEADERS } from '../security-headers'

/**
 * Source expressions that allow no origin other than the website itself: the website, nothing,
 * code and styles inside the page and images inside their address.
 */
const FIRST_PARTY_SOURCES = ["'self'", "'none'", "'unsafe-inline'", 'data:']

/**
 * Reads the directives of a content security policy.
 *
 * @param policy - Content security policy as its header states it.
 * @returns The source expressions of every directive by the name of the directive.
 */
function readDirectives(policy: string): Map<string, string[]> {
  return new Map(
    policy
      .split(';')
      .map((directive) => directive.trim().split(/\s+/))
      .filter(([name]) => name !== '')
      .map(([name, ...sources]) => [name ?? '', sources]),
  )
}

describe('security headers', () => {
  it('send the content security policy', () => {
    expect(SECURITY_HEADERS['Content-Security-Policy']).toBe(CONTENT_SECURITY_POLICY)
  })

  it('let browsers load resources only from the website itself', () => {
    const directives = readDirectives(CONTENT_SECURITY_POLICY)

    expect(directives.get('default-src')).toEqual(["'self'"])
    for (const [name, sources] of directives) {
      for (const source of sources) {
        expect(FIRST_PARTY_SOURCES, `${name} ${source}`).toContain(source)
      }
    }
  })

  it('forbid other websites to embed the website', () => {
    expect(readDirectives(CONTENT_SECURITY_POLICY).get('frame-ancestors')).toEqual(["'none'"])
    expect(SECURITY_HEADERS['X-Frame-Options']).toBe('DENY')
  })

  it('forbid plugins and other base addresses for links', () => {
    const directives = readDirectives(CONTENT_SECURITY_POLICY)

    expect(directives.get('object-src')).toEqual(["'none'"])
    expect(directives.get('base-uri')).toEqual(["'self'"])
  })
})

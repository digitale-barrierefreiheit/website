/**
 * Checks the file `security.txt` of the website, in which security researchers find out how to
 * report a vulnerability to the association, as RFC 9116 describes. The file expires, so that
 * nobody relies on outdated contacts: the test fails a month before the file expires, to remind the
 * association in time to check the contact and to renew the date.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { TEST_URLS } from './routes'

/**
 * Path of the file in the folder of static files, from which the build copies it to the address
 * `/.well-known/security.txt` that RFC 9116 defines.
 */
const SECURITY_TXT_PATH = resolve(import.meta.dirname, '../../public/.well-known/security.txt')

/**
 * Address of the website at which the file is published.
 */
const WEBSITE_ORIGIN = 'https://digitale-barrierefreiheit.org'

/**
 * Number of milliseconds in a day.
 */
const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000

/**
 * Fewest days for which the file MUST remain valid, so that the association renews it in time.
 */
const SHORTEST_REMAINING_VALIDITY_DAYS = 30

/**
 * Most days for which the file may be valid, because RFC 9116 recommends that it expires within a
 * year.
 */
const LONGEST_VALIDITY_DAYS = 366

/**
 * Reads the fields of the file, ignoring comments and empty lines.
 *
 * @returns The values of every field by its name, in the order of the file.
 * @throws If the file cannot be read.
 */
function readFields(): Map<string, string[]> {
  const fields = new Map<string, string[]>()
  for (const line of readFileSync(SECURITY_TXT_PATH, 'utf8').split(/\r?\n/)) {
    const field = /^([A-Za-z-]+):\s*(.+)$/.exec(line)
    if (field?.[1] && field[2]) {
      fields.set(field[1], [...(fields.get(field[1]) ?? []), field[2].trim()])
    }
  }
  return fields
}

describe('security.txt', () => {
  it('names at least one contact by e-mail or web address', () => {
    const contacts = readFields().get('Contact') ?? []

    expect(contacts.length).toBeGreaterThan(0)
    for (const contact of contacts) {
      expect(contact).toMatch(/^(?:mailto:\S+@\S+|https:\/\/\S+)$/)
    }
  })

  it('expires once, within a year, and not within the next month', () => {
    const expiries = readFields().get('Expires') ?? []
    expect(expiries).toHaveLength(1)

    const daysUntilExpiry = (Date.parse(expiries[0] ?? '') - Date.now()) / MILLISECONDS_PER_DAY

    expect(daysUntilExpiry).toBeGreaterThan(SHORTEST_REMAINING_VALIDITY_DAYS)
    expect(daysUntilExpiry).toBeLessThanOrEqual(LONGEST_VALIDITY_DAYS)
  })

  it('states the address at which it is published', () => {
    expect(readFields().get('Canonical')).toEqual([`${WEBSITE_ORIGIN}/.well-known/security.txt`])
  })

  it('states the languages in which reports are welcome', () => {
    expect(readFields().get('Preferred-Languages')).toEqual(['de, en'])
  })

  it('links to the policy for reports on a page of the website', () => {
    const policies = readFields().get('Policy') ?? []
    expect(policies).toHaveLength(1)

    const policy = new URL(policies[0] ?? '')

    expect(policy.origin).toBe(WEBSITE_ORIGIN)
    expect(TEST_URLS).toContain(policy.pathname)
  })
})

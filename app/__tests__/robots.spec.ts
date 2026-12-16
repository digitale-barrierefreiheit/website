/**
 * Checks `robots.txt`, which tells crawlers of search engines what they may read and where they
 * find the sitemap of the website.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { toAbsoluteUrl } from '../site'

/**
 * `robots.txt` of the website, which the website serves as it is.
 */
const ROBOTS_FILE = resolve(import.meta.dirname, '../../public/robots.txt')

describe('robots.txt', () => {
  it('names the sitemap with its absolute address', () => {
    const lines = readFileSync(ROBOTS_FILE, 'utf8').split(/\r?\n/)

    expect(lines).toContain(`Sitemap: ${toAbsoluteUrl('/sitemap.xml')}`)
  })
})

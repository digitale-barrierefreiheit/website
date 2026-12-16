/**
 * Checks the icon of the website in the ICO format, which browsers without support for the SVG icon
 * and many crawlers load from `/favicon.ico`: it holds the sizes that they show, of which search
 * engines need 48 pixels, and no larger ones, which would only make it heavier.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * Icon of the website in the ICO format, which the website serves as it is.
 */
const FAVICON_FILE = resolve(import.meta.dirname, '../../public/favicon.ico')

/**
 * Most bytes that the icon may weigh.
 */
const HEAVIEST_FAVICON = 20 * 1024

/**
 * Reads the widths of the images in the icon from the directory of the ICO file.
 *
 * @param icon - Content of the ICO file.
 * @returns The width of each image in pixels, in the order of the directory.
 */
function readImageWidths(icon: Buffer): number[] {
  const imageCount = icon.readUInt16LE(4)
  return Array.from({ length: imageCount }, (_, index) => icon.readUInt8(6 + index * 16) || 256)
}

describe('favicon.ico', () => {
  it('holds the icon in 16, 32 and 48 pixels', () => {
    expect(readImageWidths(readFileSync(FAVICON_FILE)).sort((a, b) => a - b)).toEqual([16, 32, 48])
  })

  it(`weighs at most ${HEAVIEST_FAVICON / 1024} KB`, () => {
    expect(readFileSync(FAVICON_FILE).length).toBeLessThanOrEqual(HEAVIEST_FAVICON)
  })
})

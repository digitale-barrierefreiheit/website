/**
 * Checks that the statutes of the association, the "Satzung" as a PDF file, are accessible as
 * WCAG 2.2 and PDF/UA require: besides the checks of every PDF file of the website in
 * `accessible-pdf.ts`, its headings follow its outline and its lists number their items in the
 * order in which screen readers read them.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkAccessibleWordPdf } from './accessible-pdf'
import { findPdfObjects, PDF_REFERENCE } from './pdf-documents'
import { readPdfFile, readPdfString } from './pdf-objects'
import { readTaggedText } from './pdf-tagged-text'

/**
 * Objects, data of streams and trailer of the statutes in the folder of static files.
 */
const STATUTES = readPdfFile(
  readFileSync(resolve(import.meta.dirname, '../../public/files/satzung.pdf')),
)

/**
 * Title of the document, which viewers show instead of the file name.
 */
const TITLE = 'Satzung – Digitale Barrierefreiheit e.V.'

/**
 * Number of the paragraphs of the statutes, from § 1 to § 16.
 */
const PARAGRAPHS = 16

/**
 * Label of an item of a list, a number with a period or a letter with a parenthesis, e.g. `2.` or
 * `b)`, at the start of the text of the item.
 */
const LIST_LABEL = /^\s*(?:(\d+)\.|([a-z])\))/

/**
 * Full stop that a word in lowercase follows, e.g. `Personen. die`, which ends a sentence where the
 * clause goes on, so that screen readers pause and read the rest as a fragment.
 */
const SENTENCE_BREAK_IN_CLAUSE = /\S+\.\s+[a-zäöüß]{2,}/g

/**
 * Replaces every run of white space in a text with a single space.
 *
 * @param text - The text.
 * @returns The text with single spaces, without spaces at its ends.
 */
function collapseSpaces(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

/**
 * Reader of the text of the structure elements of the statutes.
 */
const readElementText = readTaggedText(STATUTES)

/**
 * Reads the texts of the structure elements of the statutes with a structure type.
 *
 * @param type - Structure type, without its slash, e.g. `H1`.
 * @returns The text of every element of the type, in the order of the numbers of their objects.
 */
function readTextsOfType(type: string): string[] {
  return findPdfObjects(STATUTES, new RegExp(String.raw`/S\s*/${type}\b`)).map(([number]) =>
    readElementText(number).trim(),
  )
}

/**
 * Finds the objects that a structure element contains as kids, through references.
 *
 * @param element - Source of the structure element.
 * @returns The numbers of the objects, in the order of the structure.
 */
function findKids(element: string): number[] {
  const kids = /\/K\s*(\[[^\]]*\]|\d+\s+\d+\s+R\b)/.exec(element)?.[1] ?? ''
  return [...kids.matchAll(PDF_REFERENCE)].map(([, number]) => Number(number))
}

/**
 * Reads the position that the label of a list item names, e.g. 2 for `2.` or `b)`.
 *
 * @param item - Number of the object of the list item.
 * @returns The position, or nothing if the item starts without a label.
 */
function readLabelPosition(item: number): number | undefined {
  const label = LIST_LABEL.exec(readElementText(item))
  if (label?.[1]) {
    return Number(label[1])
  }
  return label?.[2] ? label[2].charCodeAt(0) - 'a'.charCodeAt(0) + 1 : undefined
}

describe('statutes', () => {
  checkAccessibleWordPdf(STATUTES, TITLE)

  it('titles its cover with the only heading of the first level', () => {
    expect(readTextsOfType('H1')).toEqual(['Satzung'])
  })

  it('heads each of its paragraphs at the second level, in their order', () => {
    const paragraphs = readTextsOfType('H2').map((heading) => /^§\s*(\d+)\s/.exec(heading)?.[1])

    expect(paragraphs).toEqual(Array.from({ length: PARAGRAPHS }, (_, index) => `${index + 1}`))
  })

  it('numbers the items of every list in the order of the structure', () => {
    const lists = findPdfObjects(STATUTES, /\/S\s*\/L\b/)

    expect(lists.length).toBeGreaterThan(0)
    for (const [number, list] of lists) {
      const positions = findKids(list).map(readLabelPosition)
      const first = positions[0] ?? 1

      expect(positions, `list ${number}`).toEqual(positions.map((_, index) => first + index))
    }
  })

  it('ends no sentence in the middle of a clause, where screen readers would pause', () => {
    const texts = ['H2', 'P', 'LBody'].flatMap(readTextsOfType)

    expect(texts.flatMap((text) => text.match(SENTENCE_BREAK_IN_CLAUSE) ?? [])).toEqual([])
  })

  it('ends no sentence in its headings', () => {
    expect(readTextsOfType('H2').filter((heading) => heading.includes('.'))).toEqual([])
  })

  it('names its bookmarks like the headings of its paragraphs', () => {
    const bookmarks = findPdfObjects(STATUTES, /\/Parent\s+\d+\s+\d+\s+R\b/)
      .map(([, item]) => readPdfString(item, 'Title'))
      .filter((title) => title !== undefined)

    expect(bookmarks.map(collapseSpaces).sort()).toEqual(
      readTextsOfType('H2').map(collapseSpaces).sort(),
    )
  })
})

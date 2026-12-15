/**
 * Helpers for the tests of pages, which read the text and the sections of a rendered page as
 * visitors perceive them.
 *
 * @module
 */

/**
 * Reads the text of an element as visitors read it: without soft hyphens, which only allow a word
 * to break, and with every run of white space as a single space.
 *
 * @param element - Element whose text is read.
 * @returns The text of the element and of all elements inside it.
 */
export function readText(element: Element | null): string {
  return (element?.textContent ?? '').replaceAll('\u00AD', '').replace(/\s+/g, ' ').trim()
}

/**
 * Finds the section of a page that a heading of the second level starts.
 *
 * @param page - Root element of the rendered page.
 * @param heading - Text of the heading of the section.
 * @returns The section element whose child is the heading.
 * @throws If the page has no section with this heading.
 */
export function findSection(page: Element, heading: string): Element {
  const sectionHeading = [...page.querySelectorAll('section > h2')].find(
    (candidate) => readText(candidate) === heading,
  )
  if (!sectionHeading?.parentElement) {
    throw new Error(`The page has no section with the heading "${heading}".`)
  }
  return sectionHeading.parentElement
}

/**
 * Lists the targets of all links inside an element.
 *
 * @param element - Element that contains the links.
 * @returns The value of the `href` attribute of every link, in the order of the document.
 */
export function listLinkTargets(element: Element): string[] {
  return [...element.querySelectorAll('a')].map((link) => link.getAttribute('href') ?? '')
}

/**
 * Lists the terms of the definition lists inside an element together with their descriptions.
 *
 * @param element - Element that contains the definition lists.
 * @returns A pair of the text of every term and the text of the description that follows it.
 */
export function listDefinitions(element: Element): [string, string][] {
  return [...element.querySelectorAll('dt')].map((term) => [
    readText(term),
    readText(term.nextElementSibling),
  ])
}

/**
 * Reads elements that crawlers read on a page of the built site, e.g. its metadata or structured
 * data, once as the browser shows them after the scripts of the page have run and once as the
 * prerendered page states them, so that end-to-end tests can compare both.
 *
 * @module
 */
import type { APIRequestContext, Page } from '@playwright/test'

/**
 * Reads elements of the page that the browser shows.
 *
 * @param page - Page with the elements.
 * @param selector - CSS selector of the elements, e.g. `script[type="application/ld+json"]`.
 * @returns The HTML of every matching element, in the order of the page.
 */
export async function readElements(page: Page, selector: string): Promise<string[]> {
  return page
    .locator(selector)
    .evaluateAll((elements) => elements.map((element) => element.outerHTML))
}

/**
 * Reads elements of a prerendered page, as crawlers receive it before any script runs.
 *
 * @param page - Page whose browser parses the prerendered HTML; the page itself stays unchanged.
 * @param request - Client for requests to the built site.
 * @param path - Path of the prerendered page.
 * @param selector - CSS selector of the elements, e.g. `script[type="application/ld+json"]`.
 * @returns The HTML of every matching element, in the order of the prerendered page.
 * @throws If the built site does not serve the page.
 */
export async function readPrerenderedElements(
  page: Page,
  request: APIRequestContext,
  path: string,
  selector: string,
): Promise<string[]> {
  const response = await request.get(path)
  if (!response.ok()) {
    throw new Error(`The built site answers ${path} with the status ${response.status()}.`)
  }
  return page.evaluate(
    ([html, elementSelector]) =>
      [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll(elementSelector)].map(
        (element) => element.outerHTML,
      ),
    [await response.text(), selector] as const,
  )
}

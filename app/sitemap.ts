/**
 * Sitemap of the website: all its pages in their hierarchy, so that visitors can find every page in
 * more than one way, as WCAG success criterion 2.4.5 Multiple Ways asks.
 *
 * @module
 */
import { HOME_PAGE, PAGE_NAMES } from './breadcrumbs'

/**
 * Page in the sitemap with the pages directly below it, or a chapter that has pages below it but no
 * page of its own.
 */
export interface SitemapPage {
  /** Short name of the page or the chapter. */
  name: string
  /** Path of the page, or its address on another domain. A chapter has none. */
  path?: string
  /** Language of the name as a language tag, if it is not German. */
  lang?: string
  /** What the page is about and who can open it, if its name does not say so. */
  description?: string
  /** Pages directly below the page, in their order. */
  subpages?: SitemapPage[]
}

/**
 * Finds the path of the page directly above a page.
 *
 * @param path - Path of a page below the home page.
 * @returns The path without its last segment, or the path of the home page for a page directly
 *   below it.
 */
function findParentPath(path: string): string {
  return path.slice(0, path.lastIndexOf('/')) || HOME_PAGE.path
}

/**
 * Builds the part of the sitemap that starts at a page.
 *
 * @param path - Path of the page.
 * @param name - Short name of the page.
 * @returns The page with all pages below it.
 */
function buildPage(path: string, name: string): SitemapPage {
  const subpages = [...PAGE_NAMES]
    .filter(
      ([subpagePath]) => subpagePath !== HOME_PAGE.path && findParentPath(subpagePath) === path,
    )
    .map(([subpagePath, subpageName]) => buildPage(subpagePath, subpageName))
  return { name, path, subpages }
}

/**
 * Builds the sitemap of the website from the short names of its pages.
 *
 * @returns The home page with all pages below it.
 */
export function buildSitemap(): SitemapPage {
  return buildPage(HOME_PAGE.path, HOME_PAGE.name)
}

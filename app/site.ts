/**
 * Name and addresses of the website, under which search engines index its pages and social
 * networks show links to them.
 *
 * @module
 */

/**
 * Name of the website, which is the name of the association.
 */
export const SITE_NAME = 'Digitale Barrierefreiheit e.V.'

/**
 * Origin of the website without a slash at the end: the one domain under which search engines index
 * its pages. The static web app in Azure redirects its other domains to it once it is set as the
 * default domain there.
 */
export const SITE_ORIGIN = 'https://digitale-barrierefreiheit.org'

/**
 * Turns a path of the website into its absolute address, e.g. for an image that social networks
 * load from the website. It also accepts the address of a file on the host that serves the page,
 * as the browser gives it for an imported file, so that a page states the same addresses before
 * and after its scripts run.
 *
 * @param pathOrUrl - Path of a page or file, starting with a slash, or its address on any host.
 * @returns The absolute URL of the page or file on {@link SITE_ORIGIN}, with the query and the
 *   fragment of `pathOrUrl`.
 */
export function toAbsoluteUrl(pathOrUrl: string): string {
  const { pathname, search, hash } = new URL(pathOrUrl, SITE_ORIGIN)
  return new URL(`${pathname}${search}${hash}`, SITE_ORIGIN).href
}

/**
 * Turns the path of a page into its canonical address: the one address under which search engines
 * index the page, without the slash at the end that the static web app redirects away.
 *
 * @param path - Path of the page, with or without a slash at the end.
 * @returns The absolute URL of the page, which ends with a slash on the home page only.
 */
export function toCanonicalUrl(path: string): string {
  return toAbsoluteUrl(path.replace(/\/+$/, '') || '/')
}

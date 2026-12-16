/**
 * Entries of the primary navigation of the website.
 *
 * @module
 */

/**
 * Entry of the primary navigation: a link to a page of the website, to a file or to another
 * website.
 */
export interface NavigationEntry {
  /** Text of the link. */
  name: string
  /** Path of the page or file, or URL of the other website. */
  to: string
  /** Whether the link stands out as the call to action of the website. */
  isCallToAction?: boolean
  /** Whether the link leads to a static file, which the browser loads without the router. */
  static?: boolean
  /** Whether the link leads to another website. */
  external?: boolean
}

/**
 * Entries of the primary navigation, in the order in which it shows them.
 */
const navigation: NavigationEntry[] = [
  {
    name: 'Der Verein',
    to: '/',
  },
  {
    name: 'Barrierefreiheit',
    to: '/kb/accessibility',
  },
  {
    name: 'Wissenswertes',
    to: '/kb',
  },
  {
    name: 'Mitglied werden',
    to: '/files/mitgliedsantrag.pdf',
    isCallToAction: true,
    static: true,
  },
  {
    name: 'Login',
    to: 'https://digitalebarrierefreiheit.sharepoint.com/',
    external: true,
  },
]

export default navigation

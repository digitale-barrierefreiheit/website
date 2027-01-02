/**
 * Portals of the association beside the website, which have addresses of their own: the manual of
 * its design system, its information security management system (ISMS) and its architecture
 * documentation. The sitemap for visitors lists them with their pages.
 *
 * @module
 */
import type { SitemapPage } from './sitemap'

/**
 * Address of the manual of the design system.
 */
const MANUAL_ORIGIN = 'https://design.digitale-barrierefreiheit.org'

/**
 * Address of the information security management system.
 */
const ISMS_ORIGIN = 'https://security.digitale-barrierefreiheit.org'

/**
 * Manual of the design system with all its pages, in the order and under the names of its own
 * navigation. Only the component Link says that it is one, because a link with the text "Link" would
 * tell nobody where it leads, and so do the layouts that visitors would take for pages of the
 * association, such as "Termine".
 */
const DESIGN_SYSTEM: SitemapPage = {
  name: 'Design-System',
  path: `${MANUAL_ORIGIN}/`,
  description: 'So gestalten wir Websites, Apps und Dokumente. Alle können es lesen.',
  subpages: [
    { name: 'Haltung und Prinzipien', path: `${MANUAL_ORIGIN}/marke/prinzipien` },
    {
      name: 'Marke',
      subpages: [
        { name: 'Logo', path: `${MANUAL_ORIGIN}/marke/logo` },
        { name: 'Farben', path: `${MANUAL_ORIGIN}/marke/farben` },
        { name: 'Typografie', path: `${MANUAL_ORIGIN}/marke/typografie` },
        { name: 'Motive aus dem Logo', path: `${MANUAL_ORIGIN}/marke/motive` },
        { name: 'Symbole', path: `${MANUAL_ORIGIN}/marke/symbole` },
        { name: 'Bilder', path: `${MANUAL_ORIGIN}/marke/bilder` },
        { name: 'Klang', path: `${MANUAL_ORIGIN}/marke/klang` },
        { name: 'Gesprochene Texte', path: `${MANUAL_ORIGIN}/marke/gesprochene-texte` },
        { name: 'Sprache und Ton', path: `${MANUAL_ORIGIN}/marke/sprache` },
      ],
    },
    {
      name: 'Digitale Gestaltung',
      subpages: [
        { name: 'Bausteine für Seiten', path: `${MANUAL_ORIGIN}/digital/bausteine` },
        { name: 'Design-Tokens', path: `${MANUAL_ORIGIN}/digital/tokens` },
        { name: 'Android-Apps', path: `${MANUAL_ORIGIN}/digital/android` },
        { name: 'Präsentationen', path: `${MANUAL_ORIGIN}/digital/praesentationen` },
        { name: 'Vorträge', path: `${MANUAL_ORIGIN}/digital/vortraege` },
        { name: 'LaTeX-Vorlage', path: `${MANUAL_ORIGIN}/digital/latex` },
      ],
    },
    {
      name: 'Komponenten',
      path: `${MANUAL_ORIGIN}/komponenten/`,
      subpages: [
        { name: 'Card', path: `${MANUAL_ORIGIN}/komponenten/card`, lang: 'en' },
        { name: 'Collection', path: `${MANUAL_ORIGIN}/komponenten/collection`, lang: 'en' },
        {
          name: 'Description List',
          path: `${MANUAL_ORIGIN}/komponenten/description-list`,
          lang: 'en',
        },
        { name: 'Notice', path: `${MANUAL_ORIGIN}/komponenten/notice`, lang: 'en' },
        { name: 'Error Summary', path: `${MANUAL_ORIGIN}/komponenten/error-summary`, lang: 'en' },
        { name: 'Progress', path: `${MANUAL_ORIGIN}/komponenten/progress`, lang: 'en' },
        { name: 'Badge', path: `${MANUAL_ORIGIN}/komponenten/badge`, lang: 'en' },
        { name: 'Disclosure', path: `${MANUAL_ORIGIN}/komponenten/disclosure`, lang: 'en' },
        { name: 'Accordion', path: `${MANUAL_ORIGIN}/komponenten/accordion`, lang: 'en' },
        { name: 'Tabs', path: `${MANUAL_ORIGIN}/komponenten/tabs` },
        { name: 'Carousel', path: `${MANUAL_ORIGIN}/komponenten/carousel`, lang: 'en' },
        { name: 'Dialog', path: `${MANUAL_ORIGIN}/komponenten/dialog` },
        { name: 'Tooltip', path: `${MANUAL_ORIGIN}/komponenten/tooltip` },
        { name: 'Callout', path: `${MANUAL_ORIGIN}/komponenten/callout`, lang: 'en' },
        { name: 'Popover', path: `${MANUAL_ORIGIN}/komponenten/popover`, lang: 'en' },
        { name: 'Komponente Link', path: `${MANUAL_ORIGIN}/komponenten/link` },
        { name: 'Navigation', path: `${MANUAL_ORIGIN}/komponenten/navigation` },
        { name: 'Breadcrumbs', path: `${MANUAL_ORIGIN}/komponenten/breadcrumbs`, lang: 'en' },
        { name: 'Pagination', path: `${MANUAL_ORIGIN}/komponenten/pagination`, lang: 'en' },
        { name: 'Button', path: `${MANUAL_ORIGIN}/komponenten/button` },
        { name: 'Toolbar', path: `${MANUAL_ORIGIN}/komponenten/toolbar` },
        { name: 'Text Field', path: `${MANUAL_ORIGIN}/komponenten/text-field`, lang: 'en' },
        { name: 'Text Area', path: `${MANUAL_ORIGIN}/komponenten/text-area`, lang: 'en' },
        { name: 'Password Field', path: `${MANUAL_ORIGIN}/komponenten/password-field`, lang: 'en' },
        { name: 'Code Field', path: `${MANUAL_ORIGIN}/komponenten/code-field`, lang: 'en' },
        { name: 'Switch', path: `${MANUAL_ORIGIN}/komponenten/switch`, lang: 'en' },
        { name: 'Checkbox', path: `${MANUAL_ORIGIN}/komponenten/checkbox` },
        { name: 'Toggle Button', path: `${MANUAL_ORIGIN}/komponenten/toggle-button`, lang: 'en' },
        {
          name: 'Segmented Button',
          path: `${MANUAL_ORIGIN}/komponenten/segmented-button`,
          lang: 'en',
        },
        { name: 'Radio Button', path: `${MANUAL_ORIGIN}/komponenten/radio-button`, lang: 'en' },
        { name: 'Dropdown', path: `${MANUAL_ORIGIN}/komponenten/dropdown` },
        { name: 'Selection List', path: `${MANUAL_ORIGIN}/komponenten/selection-list`, lang: 'en' },
        { name: 'Header', path: `${MANUAL_ORIGIN}/komponenten/header`, lang: 'en' },
        { name: 'Footer', path: `${MANUAL_ORIGIN}/komponenten/footer`, lang: 'en' },
        { name: 'App Frame', path: `${MANUAL_ORIGIN}/komponenten/app-frame`, lang: 'en' },
        { name: 'Ribbon', path: `${MANUAL_ORIGIN}/komponenten/ribbon`, lang: 'en' },
        {
          name: 'Rich Text Editor',
          path: `${MANUAL_ORIGIN}/komponenten/rich-text-editor`,
          lang: 'en',
        },
        { name: 'Data Table', path: `${MANUAL_ORIGIN}/komponenten/data-table`, lang: 'en' },
        { name: 'Tree', path: `${MANUAL_ORIGIN}/komponenten/tree`, lang: 'en' },
      ],
    },
    {
      name: 'Layouts',
      path: `${MANUAL_ORIGIN}/layouts/`,
      subpages: [
        { name: 'Rahmen einer Website', path: `${MANUAL_ORIGIN}/layouts/website` },
        { name: 'Landingpages', path: `${MANUAL_ORIGIN}/layouts/landingpage` },
        { name: 'Layout für Beiträge', path: `${MANUAL_ORIGIN}/layouts/beitraege` },
        { name: 'Layout für Termine', path: `${MANUAL_ORIGIN}/layouts/termine` },
        { name: 'Layout für Projekte', path: `${MANUAL_ORIGIN}/layouts/projekte` },
        { name: 'Layout für Newsletter', path: `${MANUAL_ORIGIN}/layouts/newsletter` },
        { name: 'Formular in Schritten', path: `${MANUAL_ORIGIN}/layouts/formular-in-schritten` },
        { name: 'Layout für Apps im Browser', path: `${MANUAL_ORIGIN}/layouts/app-im-browser` },
        {
          name: 'Layout für Apps auf dem Smartphone',
          path: `${MANUAL_ORIGIN}/layouts/app-auf-dem-smartphone`,
        },
      ],
    },
    {
      name: 'Praxisbeispiele',
      subpages: [{ name: 'Intranet mit SharePoint', path: `${MANUAL_ORIGIN}/praxis/intranet` }],
    },
    { name: 'Lizenzen', path: `${MANUAL_ORIGIN}/lizenzen` },
  ],
}

/**
 * Information security management system with its registers. It starts with the page on which members
 * sign in, because everybody can open that one.
 */
const ISMS: SitemapPage = {
  name: 'Informationssicherheits-Management-System (ISMS)',
  path: `${ISMS_ORIGIN}/anmeldung`,
  description:
    'So gehen wir sicher mit Daten, Geräten und Diensten um. Die Seiten sind nur für Mitglieder. Du meldest dich mit deinem Konto vom Verein an.',
  subpages: [
    {
      name: 'Verzeichnis der Verarbeitungstätigkeiten',
      path: `${ISMS_ORIGIN}/verarbeitungstaetigkeiten`,
    },
    { name: 'Aufbewahrungs- und Löschregeln', path: `${ISMS_ORIGIN}/loeschregeln` },
    { name: 'Interessenabwägungen', path: `${ISMS_ORIGIN}/interessenabwaegungen` },
  ],
}

/**
 * Architecture documentation, which only its start page represents here.
 */
const ARCHITECTURE_DOCUMENTATION: SitemapPage = {
  name: 'Architekturdokumentation',
  path: 'https://architecture.digitale-barrierefreiheit.org/',
  description:
    'So sind unsere technischen Systeme aufgebaut. Die Seiten sind auf Englisch und nur für Mitglieder. Du meldest dich mit deinem Konto vom Verein an.',
}

/**
 * All portals in the order in which the sitemap for visitors lists them.
 */
export const PORTALS: readonly SitemapPage[] = [DESIGN_SYSTEM, ISMS, ARCHITECTURE_DOCUMENTATION]

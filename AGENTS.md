# AGENTS.md

Central instructions for AI agents working in this repository. The key words MUST, MUST NOT, SHOULD, SHOULD NOT and MAY are used as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).

## Project

This repository contains the website of **Digitale Barrierefreiheit e.V.**, a German non-profit association (eingetragener Verein) based in Nuremberg. The association supports and promotes the accessibility of online and digital products in German-speaking regions.

- **Audience:** German-speaking people.
- **Stakeholders:** persons with disabilities, politics, other organizations, education and science.
- The website is the association's showcase: every barrier on it undermines the association's credibility. Accessibility is therefore never traded for visual design, convenience or speed.

### Language

- All user-facing content is German. The page language `de` is set in `nuxt.config.ts`; passages in another language MUST carry a `lang` attribute.
- Code, identifiers, file names, routes, doc comments and commit messages are English.
- In markup (template text and static attribute values such as `alt`), German umlauts and ß and all other non-ASCII characters MUST be written as HTML entities. Named entities are preferred, e.g. `&auml;`, `&Uuml;`, `&szlig;`, `&euro;`, `&nbsp;`; hexadecimal numeric references are only a fallback for characters without a named entity, e.g. `&#x202F;` for the narrow no-break space.
- HTML entities are not decoded in TypeScript strings and template expressions (`{{ }}`, bound attributes such as `:alt`), e.g. page titles set with `useHead` or labels in `navigation.ts`; they would appear literally. Write the characters themselves there.
- German typography: a dash is `&ndash;`, not a hyphen, a narrow no-break space `&#x202F;` separates a number from its percent sign, e.g. `16&#x202F;%`, and quotations use the German quotation marks `&bdquo;` and `&ldquo;`. `app/__tests__/typography.spec.ts` checks this in all templates except the legal texts.
- The website addresses its readers informally with "du", e.g. `Schreib uns gern an`, also in accessible names such as the label `Du bist hier` of the breadcrumb navigation. Quotations keep the words of their source. Texts that address businesses rather than readers, e.g. the invitation to providers of accessibility audits, MAY keep the formal "Sie". `app/__tests__/form-of-address.spec.ts` finds formal pronouns within a sentence, except in the components listed there as addressing businesses; at the start of a sentence, "Sie" cannot be told apart from "sie" (they), so check those by reading.
- Content conventions, implemented as helper classes in `app/assets/css/global.css`:
  - gender-inclusive forms: `Nutzer<span class="gender-colon"></span>innen` (renders as "Nutzer:innen"),
  - thousands separators: `300<span class="decimal-point"></span>000` (renders as "300.000").

  Optical separators such as these are drawn by CSS only: use the helper classes and never write the character itself. Text browsers such as Lynx ignore CSS and show "Nutzerinnen" and "300000"; this is intended.

## Tech stack

- **Nuxt** with **Vue 3** single-file components and **TypeScript**.
- **Tailwind CSS** v4, configured CSS-first in `app/assets/css/`. There is no `tailwind.config.js`.
- **Vitest** for unit and component tests, **Playwright** with **axe-core** for end-to-end tests of the built site.
- **ESLint** with the rules of `@nuxt/eslint` and **vue-tsc** (`nuxt typecheck`) for static checks; formatting is left to Prettier.
- **Azure Static Web Apps** hosting via the Nitro `azure` preset, Node.js 22.

Nuxt and Tailwind CSS SHOULD be kept at their latest stable versions; Dependabot (`.github/dependabot.yml`) proposes updates every week. `package.json` states the versions in use; follow the official documentation of exactly these versions rather than memory, because Nuxt 4 and Tailwind CSS 4 differ substantially from their predecessors. Add a dependency only if Nuxt, Vue or the web platform cannot reasonably do the job.

Two major versions are held back on purpose:

- **Node.js 22**, because Azure Static Web Apps supports no newer version yet. The Azure build uses the newest Node.js version that `engines.node` in `package.json` allows. Move to the next LTS version as soon as Azure supports it, at the latest before Node.js 22 reaches its end of life on 30 April 2027.
- **TypeScript 6**, because TypeScript 7, the native port, offers no compiler API yet, which typescript-eslint needs. Dependabot ignores major updates of TypeScript.

## Commands

| Purpose                                                          | Command                        |
| ---------------------------------------------------------------- | ------------------------------ |
| Install dependencies                                             | `npm ci`                       |
| Start the development server on http://localhost:3000            | `npm run dev`                  |
| Run unit and component tests (fast, for the TDD cycle)           | `npx vitest run`               |
| Check the code with ESLint                                       | `npm run lint`                 |
| Check the types of all TypeScript and Vue files                  | `npm run typecheck`            |
| Run a single unit or component test file                         | `npx vitest run <path>`        |
| Build for production (prerenders all routes to `.output/public`) | `npm run build`                |
| Run all tests, including the end-to-end tests of the built site  | `npm run build && npm test`    |
| Run a single end-to-end test file against the built site         | `npx playwright test <path>`   |
| Serve the built site in the Azure Static Web Apps emulator       | `npm run swa`                  |
| Format files                                                     | `npx prettier --write <files>` |

`npm test` runs Vitest and then Playwright. Playwright serves `.output/public` on port 4280 and stops with an error if the port is taken, so it never tests another server. It uses the Chromium at `CHROME_PATH`, which the devcontainer provides; without it, install a browser once with `npx playwright install chromium`. The text browser test needs Lynx, which the devcontainer and the CI workflow install; elsewhere install it with `sudo apt-get install lynx`. Only `npm run swa` needs the Azure Functions Core Tools.

## Project structure

```text
app/
  pages/                    Routes (file-based routing). Nuxt turns every .vue and .ts file in it
                            into a route, except test files, so helpers of page tests live in
                            app/__tests__/
  error.vue                 Error page, e.g. for a page that does not exist, in the default layout
  layouts/default/          Default layout: skip link, header, main content, footer
  components/
    layout/                 Layout patterns: BaseLayout, Header, Footer with LegalNavigation,
                            Main, Content, RunningText, BlueBar, PaleBlueBar, PageHeader with
                            Breadcrumbs, …
    patterns/               Other reusable design patterns: CallToActionLink, Card, CardList,
                            LinkList, MediaTeaser, ScrollableTable
    content/<area>/         Content sections of one page or area (home, knowledge-base/…,
                            legal-notice, privacy-policy, accessibility-statement,
                            conformance-reports/…, sitemap, error)
    content/common/         Content sections shared by several pages, e.g. MembershipBanner
  assets/css/               main.css (entry) imports base.css (Tailwind, dark variant, theme
                            variables, color roles, base styles), utilities.css (custom utilities)
                            and global.css (element styles, e.g. type scale and focus indicator)
  assets/images/<area>/     Images, grouped like the content components
  composables/              usePageMetadata (title, description, canonical address and preview of
                            shared links of a page) and useStructuredData (JSON-LD of a page)
  navigation.ts             Entries of the primary navigation
  breadcrumbs.ts            Short names of all pages for the breadcrumb trails and the sitemap
  sitemap.ts                Tree of all pages for the sitemap, built from breadcrumbs.ts
  portals.ts                Portals of the association beside the website with their pages, which the
                            sitemap lists as well: the manual of the design system, the ISMS and the
                            architecture documentation
  site.ts                   Name and canonical domain of the website, canonical and absolute URLs
  structured-data.ts        JSON-LD about the association, the website and breadcrumb trails
  error-names.ts            Names of errors that the error page shows
  conformance-report.ts     Results of the conformance report of the website for WCAG 2.2 and
                            EN 301 549, with the date of the report
  dates.ts                  Formatting of dates for German readers
  security-headers.ts       Security headers of all responses, e.g. the Content Security Policy,
                            which nuxt.config.ts passes to Azure Static Web Apps
  __tests__/routes.ts       TEST_URLS: all routes that the end-to-end tests check
  __tests__/page-sections.ts
                            Helpers of the component tests of pages, which read their text,
                            sections, links and definitions as visitors perceive them
  __tests__/images.ts       Shared end-to-end assertion that an image has loaded and loading of all
                            images of a page
  __tests__/file-links.ts   Shared end-to-end assertion that a link to a file states its format and
                            size
  __tests__/sitemap-xml.ts  Reader of the sitemap for search engines
  __tests__/pdf-objects.ts  Reader of the objects of PDF files, with which the tests check their
                            title, language, tags and form fields
  __tests__/pdf-documents.ts
                            Queries of these objects, e.g. the fonts of the pages
  __tests__/pdf-tagged-text.ts
                            Reader of the text of the structure elements of tagged PDF files
  __tests__/accessible-pdf.ts
                            Checks that every PDF file shares: title, language, tags, text
                            alternatives, embedded fonts, Word and Facit
  __tests__/accessibility/  WCAG, contrast-over-backgrounds, page title, reflow, text-spacing,
                            word-break, reduced-motion, text-size, heading-size, focus-appearance,
                            print-contrast, text-browser, without-scripts-and-styles, landmarks,
                            link-purpose, line-length and text-alternatives tests of all routes;
                            target-size.ts: shared
                            end-to-end assertion of the 44 × 44 CSS pixel target size; contrast.ts:
                            shared measurement of the contrast of text over images and gradients
  __tests__/privacy/        Test that no route loads resources from third-party servers
  __tests__/security/       Tests that the built site serves its security.txt and its security
                            headers, and that no page violates its Content Security Policy
  __tests__/performance/    Tests that no route loads more than its page weight budget and that
                            every image states its width and height
  __tests__/seo/            Canonical address, description, preview of shared links, structured
                            data and internal links of all routes; redirects of the static web app;
                            page-elements.ts: shared reading of elements of a page and of its
                            prerendered HTML; client-side-navigation.ts: shared following of a link
                            without loading a new document
  __tests__/*.spec.ts       Tests of conventions for all files, e.g. that every component scopes its
                            styles and writes non-ASCII characters in markup as HTML entities
public/                     Static files served as they are, e.g. files/mitgliedsantrag.pdf,
                            .well-known/security.txt, robots.txt and sitemap.xml for search engines
nuxt.config.ts              Nuxt, head and Nitro configuration (Azure preset, prerendering, redirects)
vitest.config.ts            Unit and component tests
playwright.config.ts        End-to-end tests (*.e2e.spec.ts) of the built site in .output/public
.github/workflows/          CI/CD: build, test and deploy to Azure
.github/dependabot.yml      Weekly updates of npm packages and GitHub Actions
```

Tests live in `__tests__` folders next to the code they test. `.output/`, `.nuxt/` and `staticwebapp.config.json` are generated by the build and MUST NOT be edited; configure routes and redirects in `nuxt.config.ts`.

## Accessibility

The website MUST be accessible and conform to WCAG 2.2 at a high level:

- **Level AA is the minimum** for every page, component and state. **Level AAA** success criteria SHOULD be met wherever feasible, e.g. a contrast of at least 7:1 (1.4.6), link purpose from the link text alone (2.4.9), targets of at least 44 × 44 CSS pixels (2.5.5) and an easily understandable reading level (3.1.5).
- Use semantic HTML first and ARIA only where HTML has no native means. Links (`<a>`, `<NuxtLink>`) navigate, buttons (`<button>`) trigger actions; never swap their roles.
- Keep the page structure intact: the skip link in `BaseLayout.vue`, exactly one `<main>`, labelled landmarks such as `<nav aria-label="…">`, exactly one `<h1>` per page and heading levels without gaps.
- Every page below the home page starts with `PageHeader.vue`: its decorative key image across the width of the screen, which the legal texts, the conformance reports and the sitemap leave out, the breadcrumb navigation, which shows where the page lies in the website (2.4.8), the `<h1>` and an optional lead and introduction, which the legal texts and the conformance reports leave out as well. Every page needs a short name in `app/breadcrumbs.ts`, and so does every page above it; the sitemap (`/sitemap`) lists every page by these names in their order.
- Every page MUST have its own descriptive title, e.g. `Overlay-Tools – Digitale Barrierefreiheit e.V.`, which it sets with `usePageMetadata` (see [Search engines](#search-engines)).
- Everything MUST be operable with the keyboard alone, in a logical focus order and with a clearly visible focus indicator that is not hidden by other content.
- Informative images need a German text alternative of at most 80 characters, which fits on one line of a braille display; decorative images get `alt=""` or are CSS backgrounds. Every `<img>` states its `width` and `height`, so that the page does not shift while it loads.
- Content MUST reflow without horizontal scrolling at a width of 320 CSS pixels (400 % zoom) and MUST stay usable with increased text spacing. Use relative units.
- Motion animations MUST stop when the user prefers reduced motion (`motion-safe:` and `motion-reduce:` variants).
- Links to files SHOULD state format and size, e.g. "Mitgliedsantrag (PDF, 120 KB)".
- PDF files MUST be as accessible as the pages: a title that viewers show instead of the file name, the language, tags for all content, text alternatives and form fields whose names contain their visible labels. The association writes them in Microsoft Word in its corporate typeface Facit and exports them with Adobe Acrobat. Agents MUST NOT change their design, typeface, wording or tool chain without the requester's approval; accessibility fixes keep their appearance. After a change, update the size in the link text. `app/__tests__/accessible-pdf.ts` holds the checks that every PDF file shares; `app/__tests__/membership-application.spec.ts` checks the membership application and `app/__tests__/statutes.spec.ts` the statutes (Satzung).
- Links that stand on their own rather than in a sentence, e.g. after a colon, go into `LinkList.vue`: it makes them targets of 44 × 44 CSS pixels and keeps a link that wraps in one box, whose focus indicator meets 2.4.13 Focus Appearance.
- Automated audits find only part of all barriers. UI changes additionally need manual checks: keyboard only, 400 % zoom, dark mode, print preview, disabled JavaScript and, where possible, a screen reader.

## Rendering and hosting

- **Server-side rendering is essential**, because text browsers and braille readers depend on complete HTML. All routes are prerendered at build time (`nitro.routeRules` in `nuxt.config.ts`).
  - Every page MUST be complete and usable without JavaScript; JavaScript MAY only enhance it. Content inside `<ClientOnly>` or loaded in the browser MUST NOT be essential. Controls that only work with JavaScript, such as the menu button of the primary navigation, are rendered only once JavaScript runs, so that text browsers and pages whose JavaScript fails offer no control that does nothing.
  - Server-side rendering MUST NOT be disabled. Check the prerendered HTML in `.output/public/<route>/index.html` after `npm run build`.
- The website is hosted on **Azure Static Web Apps** at the lowest possible cost. Prefer work at build time over work at request time; additional Azure resources or paid plans need the requester's agreement.
- **This project contains no server-side business logic**, such as API routes or server middleware in `server/`; that belongs in separate API projects. If a task needs server-side logic, e.g. a contact form or an online membership application, stop and design the solution together with the requester (API project, interface, data protection, costs) before implementing anything.
- Requests for pages that do not exist reach the server function, which renders `app/error.vue` with the status 404. The error page is German, keeps the header and footer of the website and is not indexed.

## Search engines

The association wants to be found first when people in Germany search for digital accessibility. Accessibility comes first here, too: search engines rely on the same semantic HTML, meaningful headings and link texts that assistive technologies need, and no change for search engines may add a barrier.

- Every page has one address: its canonical address on `https://digitale-barrierefreiheit.org` (`SITE_ORIGIN` in `app/site.ts`), without a slash at the end except for the home page. The static web app redirects addresses with a slash at the end (`trailingSlash: 'never'`); the other domains redirect to the default domain set in Azure.
- Every page calls `usePageMetadata` with its title and a description of its own of 50 to 160 characters, in German and addressing readers with "du". It sets the canonical link and the preview of shared links (Open Graph) with the image `app/assets/images/share-preview.jpg` and its text alternative.
- Structured data is written in JSON-LD with `useStructuredData` and the functions of `app/structured-data.ts`, never as microdata. The details of the association there agree with the provider identification in the footer and in the legal notice (`ProviderIdentification.vue`) and with the social media links in the footer; a change to one needs the same change to the others.
- Search engines such as Google also read pages with their scripts. A page therefore states the same metadata and structured data before and after its scripts run, and following a link in the browser replaces them completely with those of the page it leads to. Their addresses come from `toCanonicalUrl` and `toAbsoluteUrl` in `app/site.ts`, never from the host that serves the page: in the browser, an imported image has an absolute address on that host, e.g. a preview environment, which `toAbsoluteUrl` moves to `SITE_ORIGIN`.
- `public/sitemap.xml`, the sitemap for search engines, lists the canonical address of every page in the order of `TEST_URLS`, then the sign-in pages of the portals for members, the only pages there that everybody can open, then in alphabetical order the pages of the manual of the association's design system (https://design.digitale-barrierefreiheit.org). `scripts/website-sitemap.mjs` in the repository of the design system writes the pages of the manual; run it whenever one is added, moved or removed. Search engines accept pages on another domain here only if the `robots.txt` of that domain names this sitemap, as that of the manual does.
- The sitemap for visitors (`/sitemap`) builds itself from `app/breadcrumbs.ts`, which names the pages of the website, and `app/portals.ts`, which names the portals of the association beside it. The manual is listed there with all its pages, in the order and under the names of its own navigation; change them whenever `public/sitemap.xml` changes. `app/__tests__/portals.spec.ts` finds pages that are missing or gone.
- Internal links lead directly to canonical addresses. When a page moves, its old address redirects permanently (status 301) to the new one, both in `nitro.azure.config.routes` for Azure and in `nitro.routeRules` for other servers, as `/accessibility` does.
- Decisions with legal or organizational consequences stay with the association, e.g. which contact details are public, whether the association states its tax-exempt status in structured data, and whether `robots.txt` admits crawlers that train AI models.

## Test-driven development

Everything MUST be tested, and the tests come first:

1. Write a test that describes the intended behavior, run it and see it fail for the expected reason.
2. Write the simplest implementation that makes it pass.
3. Refactor while all tests stay green.

- Name test files after the unit under test: `<Unit>.spec.ts` for unit and component tests (Vitest), `<topic>.e2e.spec.ts` for end-to-end tests against the built site (Playwright).
- Component tests check the rendered semantics (elements, landmarks, heading levels, accessible names, text alternatives, link targets, `lang` attributes), not CSS classes or implementation details. They live in the `__tests__` folders of `app/components/`, `app/layouts/` and `app/pages/`, and the test of the error page in `app/__tests__/error.spec.ts`, where Vitest runs them in the Nuxt environment, and mount components with `mountSuspended` from `@nuxt/test-utils/runtime`, e.g. `app/components/layout/__tests__/ContentWithRightAside.spec.ts`. All other `*.spec.ts` files are plain unit tests.
- Logic such as composables and utilities is tested in all branches.
- Every route MUST be listed in `TEST_URLS` in `app/__tests__/routes.ts` and in `public/sitemap.xml`. The end-to-end tests check every listed route for the WCAG 2.2 level A, AA and AAA rules and best practices of axe-core in light and dark mode, on a wide and a 320 CSS pixel narrow screen, for text over images and gradients, which axe-core cannot check, with a contrast of at least 7:1, or 4.5:1 if it is large, in the same modes and on the same screens, for a descriptive title, for horizontal scrolling at 320 CSS pixels, for content that is cut off or scrolls sideways with increased text spacing, for words broken apart at the narrowest width of every breakpoint, for motion when reduced motion is preferred, for text of at least 16 CSS pixels that grows with the font size set in the browser, for headings that are larger than the body text and get smaller from level to level, for a focus indicator of every focusable element that meets success criterion 2.4.13 Focus Appearance in light and dark mode, for printed text with a contrast of at least 7:1 in light and dark mode, for header, main content and footer that start at the same left edge on screens and on paper, for the main heading on the first screen of a phone, for cards in rows of equal widths without a card alone in the last row, for a page weight of at most 1 MB, for requests to third-party servers, for violations of the Content Security Policy, for the text that the text browser Lynx shows (skip link first, main heading, no control that needs JavaScript, no image without a text alternative, no unresolved character reference), for the same text without JavaScript as with it, for symbols that keep their size without styles, for complementary landmarks inside the main content, for link texts that say nothing about their destination, for lines of running text of more than 80 characters on wide screens, for text alternatives of more than 80 characters, for images without width and height, for a canonical address, a description of its own and a preview of shared links with a text alternative, for structured data that agrees with the footer, the legal notice and the breadcrumb navigation, for metadata and structured data that stay as prerendered when the scripts run and that following a link replaces completely, for internal links that lead to canonical addresses and, in the generated configuration of the static web app, for the redirects. All of them MUST pass.
- Test code follows the same rules as production code.

## Architecture and code

### Structure

- Every module, file, component, class, method and function MUST have **exactly one responsibility** at its level of abstraction. If describing it needs an "and", split it.
- Everything MUST be kept small and simple.
- Recurring design and layout patterns SHOULD be extracted into reusable components. Before writing markup or styles, look for a component to reuse or extend. Layout patterns go into `app/components/layout/`, other reusable design patterns (e.g. quotation, card, call to action) into `app/components/patterns/`.
- Pages compose components and set page metadata such as the title; they contain no styles and no content of their own.
- Use TypeScript everywhere (`<script setup lang="ts">` in components). Avoid `any`; use precise types or `unknown`.

### Names and comments

- Names MUST state clearly what something is and what it is for, e.g. `MembershipBanner` or `waitForServer`. Avoid unclear abbreviations and generic names such as `data`, `info` or `helper`.
- Code MUST be readable without comments. **Inline comments are not allowed**, neither in TypeScript nor in templates or CSS. Directives that tools require in comment form, e.g. `/// <reference … />`, are exempt.
- **Every module, component, class, interface, type, function, method, property, field and constant MUST have a doc comment** (`/** … */`), whether exported or not, including `private` and `protected` members and test code.
- Doc comments describe purpose and contract: what something is, what it is for, its parameters, return value and errors (`@param`, `@returns`, `@throws`). They do not describe how it works.
- TypeScript files start with a module doc comment (`@module`).
- Every Vue component has a `<script setup lang="ts">` block that starts with the component's doc comment. Declare props, emits and slots with `defineProps`, `defineEmits` and `defineSlots`, and document every member.

### Styling

- Templates use only **domain, business and semantic class names** that say what an element is (`membership-banner`, `quotation`), not what it looks like.
- **Tailwind utility classes MUST NOT appear in templates.** They are used only with `@apply` inside the semantic classes.
- Component styles live in the component's `<style scoped>` block, which starts with `@reference` to `app/assets/css/main.css` (relative path).
- Site-wide styles of plain HTML elements belong in `global.css`, custom utilities (`@utility`) in `utilities.css` and theme variables in `base.css`.
- Colors come from the theme variables in `base.css`: the brand colors `--color-brand-*`, taken from the logo, e.g. `bg-brand-navy`, and the color roles `--color-background`, `--color-text`, `--color-border`, `--color-link`, `--color-link-hover`, `--color-call-to-action-background`, `--color-call-to-action-highlight`, `--color-call-to-action-glow`, `--color-call-to-action-text`, `--color-card-background` and `--color-card-accent`, which follow the color scheme. A surface with a background of its own sets the roles of the links, calls to action and cards on it, as `BlueBar.vue` does.
- Neighboring sections of a page differ in their background: white, the navy band `BlueBar.vue` or the pale blue band `PaleBlueBar.vue`. Accents in the yellow of the logo, such as the edges of cards on navy, are used sparingly and never fill large areas such as buttons, because the saturated yellow glares. Lines that divide content run from blue to yellow, e.g. with the utility `border-brand-gradient`.
- Spacing that structures the page uses the spacing tokens of `base.css`, which grow on wider screens: `gutter` for the side margins of the content (`px-gutter`), `section` between sections (`py-section`) and `card` inside cards and tiles (`p-card`). Running text that may span the full width is limited to the reading width `max-w-reading` (theme token `--container-reading`), so that its lines hold at most 80 characters (WCAG 1.4.8).
- Font sizes are set in rem, so that text grows with the font size set in the browser; no text is smaller than 1rem. Headings get their sizes from the type scale in `global.css`; components SHOULD NOT change them. The only exception are the headings of cards, which `Card.vue` gives the size of third-level headings at every level, so that they fit into the card.
- The focus indicator is defined once in `global.css` (`:focus-visible`): an anthracite outline with a yellow halo, visible on every background. Components MUST NOT remove or restyle it.
- Every component MUST work in light mode, dark mode (`dark:`, which follows `prefers-color-scheme` on screens only) and print (`print:`, which builds on the light mode). On paper, all content starts at the left edge of the page without the gutter, and navigation, calls to action and decorative images are left out.
- Words stay whole at every screen width: no automatic hyphenation (`hyphens: auto`). Where a long word does not fit, give it room with fewer columns or a smaller font size at that breakpoint. Where neither is possible, e.g. in the first column of a table that scrolls sideways, a soft hyphen (`&shy;`) between the parts of a compound word MAY break it there, e.g. `Handlungs&shy;empfehlungen`. `overflow-wrap: break-word` on `body` is only the last resort against horizontal scrolling.

Example `app/components/patterns/Quotation.vue`:

```vue
<script setup lang="ts">
/**
 * Quotation with its source, e.g. a statement by an organization of persons with disabilities.
 */
defineProps<{
  /** Person or organization the quotation is attributed to. */
  source: string
}>()

defineSlots<{
  /** The quoted text. */
  default(): unknown
}>()
</script>

<template>
  <figure class="quotation">
    <blockquote>
      <slot />
    </blockquote>
    <figcaption>{{ source }}</figcaption>
  </figure>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.quotation {
  @apply flex flex-col gap-5 p-card border border-brand-blue;
  @apply dark:border-brand-blue-light;
  @apply print:block print:p-0;
}
</style>
```

### Formatting

Prettier (`.prettierrc.json`: no semicolons, single quotes, 100 characters per line) and `.editorconfig` (UTF-8, two spaces) define the format. Format every changed file.

## Legal requirements

EU and German law apply, among others:

- **BGB** (Bürgerliches Gesetzbuch): association law, e.g. representation of the association by its board (§ 26 BGB), and contract law, e.g. for memberships.
- **DDG** (Digitale-Dienste-Gesetz): provider identification ("Impressum", § 5 DDG) that is easily recognizable, directly accessible and permanently available.
- **TDDDG** (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz): storing or reading information on the visitor's device, e.g. cookies or local storage, requires consent unless it is strictly necessary (§ 25 TDDDG).
- **DSGVO** (Datenschutz-Grundverordnung, GDPR): every processing of personal data, including the visitor's IP address, needs a legal basis and follows data minimization and privacy by design and by default.
- **BITV 2.0** (Barrierefreie-Informationstechnik-Verordnung): accessibility based on EN 301 549 and WCAG, an accessibility statement ("Erklärung zur Barrierefreiheit") with a feedback mechanism, and explanations in Leichte Sprache and Deutsche Gebärdensprache.
- **BFSG** (Barrierefreiheitsstärkungsgesetz): the German implementation of the European Accessibility Act, with accessibility requirements for products and services since 28 June 2025.
- **UrhG** (Urheberrechtsgesetz): images, texts, quotations and fonts need a license or a legal permission, such as the right to quote, and a source.

Rules that follow from this:

- Resources MUST NOT be loaded from third-party servers at runtime: no fonts, scripts, styles, images, videos, maps, iframes, analytics or social media widgets. Host them on this website instead; `@nuxt/fonts` already does this for fonts. The Content Security Policy in `app/security-headers.ts` allows only resources of the website itself and forbids embedding it in other websites.
- Cookies, local storage, tracking, analytics and any processing of personal data, e.g. through forms, MUST NOT be added without the requester's explicit approval. They also require an updated privacy notice ("Datenschutzerklärung").
- Legally required information MUST stay reachable from every page: the provider identification in `app/components/layout/Footer.vue` and, through `LegalNavigation.vue` in the footer, the legal notice (`/legal-notice`), the privacy policy (`/privacy-policy`) and the accessibility statement (`/accessibility-statement`) with its feedback mechanism (`#feedback`).
- Agents MUST NOT write or change legal texts (Impressum, Datenschutzerklärung, Erklärung zur Barrierefreiheit) on their own; their content is provided or approved by the association. They live in `app/components/content/legal-notice/`, `privacy-policy/` and `accessibility-statement/`. Legal texts and conformance reports state only what the law requires and readers need, as briefly as possible, without leads, introductions, summaries or explanations.
- A change that affects accessibility, such as a new page, new content or a fixed barrier, updates the conformance report in `app/conformance-report.ts` in the same commit; point out to the requester when the accessibility statement needs an update, too. Both are reviewed at least once a year; `REPORT_DATE` states the date of the last review.
- A new service of another provider that the website links to for use, such as a social media channel, needs an entry in the privacy policy and in the register of conformance reports (`/accessibility-statement/conformance-reports`).
- `public/.well-known/security.txt` (RFC 9116) expires after at most a year. `app/__tests__/security-txt.spec.ts` fails from 30 days before its `Expires` date; renew the date then and keep the contact current.
- Agents do not give legal advice. If a change may have legal implications, point them out and let the requester decide.

## Definition of done

A task is done when:

- [ ] the tests were written first and all unit and component tests pass,
- [ ] `npm run lint` and `npm run typecheck` report no problems,
- [ ] `npm run build` succeeds and, for UI changes, `npm test` passes,
- [ ] UI changes were checked manually as described under Accessibility, or the requester was told which checks are still open,
- [ ] every declaration has a doc comment, and there are no inline comments and no Tailwind utility classes in templates,
- [ ] all changed files are formatted with Prettier,
- [ ] no third-party requests, cookies, storage or processing of personal data were added without approval,
- [ ] German texts are correct and easy to understand, with special characters in markup written as HTML entities.

## Git and deployment

- `dev` is the main branch. Every push to `dev` builds, tests and deploys the website to Azure; pull requests into `dev` get a preview environment.
- Dependabot opens update pull requests into `dev`. They are built and tested, but get no preview environment, because workflows started by Dependabot cannot read the repository secrets.
- **Agents MUST NOT commit to `dev`**, merges included. Bigger tasks that need commits are done on a separate feature branch, e.g. `feature/page-titles`, which reaches `dev` only through a pull request. Smaller changes stay uncommitted for the requester to review.
- Push branches and open pull requests only when asked.
- Commit messages are one English sentence in the past tense ending with a period, e.g. `Added telephone number.`
- Never commit secrets or generated files.

## About this file

- `AGENTS.md` is the single source of instructions for all AI agents. Tool-specific instruction files, e.g. `CLAUDE.md` or `.github/copilot-instructions.md`, MUST NOT duplicate it; if one is needed, it only refers to this file, e.g. a `CLAUDE.md` containing `@AGENTS.md`.
- Keep this file current: a change to conventions, commands or structure updates this file in the same commit.

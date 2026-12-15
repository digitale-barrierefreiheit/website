/**
 * Security headers that Azure Static Web Apps sends with every response of the website, in
 * addition to the headers that it sends by itself, such as `Strict-Transport-Security`.
 *
 * @module
 */

/**
 * Directives of the content security policy with their sources. Browsers load resources only from
 * the website itself, which enforces the rule that no resource comes from a third-party server.
 * Scripts and styles inside the page are allowed, because Nuxt writes its configuration with an ID
 * that changes with every build and the styles of the components into every page.
 */
const CONTENT_SECURITY_POLICY_DIRECTIVES: Readonly<Record<string, readonly string[]>> = {
  'default-src': ["'self'"],
  'script-src': ["'self'", "'unsafe-inline'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'none'"],
  'upgrade-insecure-requests': [],
}

/**
 * Content security policy of the website, as its header states it.
 */
export const CONTENT_SECURITY_POLICY = Object.entries(CONTENT_SECURITY_POLICY_DIRECTIVES)
  .map(([name, sources]) => [name, ...sources].join(' '))
  .join('; ')

/**
 * Security headers by their names: the content security policy, the same ban on embedding the
 * website for browsers that do not know `frame-ancestors`, the browser features that the website
 * does not use and the isolation of the website from windows that other websites open.
 */
export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  'Content-Security-Policy': CONTENT_SECURITY_POLICY,
  'X-Frame-Options': 'DENY',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
}

/**
 * Checks that every page of the built site has one address only, so that search engines index each
 * page once instead of splitting its ranking between several addresses: the static web app in
 * Azure redirects addresses with a slash at the end to those without, and it redirects the old
 * short address of the article about accessibility permanently to the article in the knowledge
 * base.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'

/**
 * Configuration of the static web app in Azure, which the build generates from `nuxt.config.ts`.
 */
const STATIC_WEB_APP_CONFIG_FILE = resolve(import.meta.dirname, '../../../staticwebapp.config.json')

/**
 * Rule of the static web app for requests to a route, as far as the tests need it.
 */
interface RouteRule {
  /** Route that the rule applies to. */
  route: string
  /** Address that the rule redirects to. */
  redirect?: string
  /** File that the rule serves instead. */
  rewrite?: string
  /** HTTP status code of the redirect. */
  statusCode?: number
}

/**
 * Configuration of the static web app, as far as the tests need it.
 */
interface StaticWebAppConfig {
  /** How the static web app treats a slash at the end of an address. */
  trailingSlash?: string
  /** Rules for requests to routes, of which the first that matches applies. */
  routes: RouteRule[]
}

/**
 * Reads the configuration of the static web app that the build generated.
 *
 * @returns The parsed configuration.
 * @throws If the build has not generated the configuration.
 */
function readStaticWebAppConfig(): StaticWebAppConfig {
  return JSON.parse(readFileSync(STATIC_WEB_APP_CONFIG_FILE, 'utf8')) as StaticWebAppConfig
}

test('the static web app redirects addresses with a slash at the end to those without', () => {
  expect(readStaticWebAppConfig().trailingSlash).toBe('never')
})

test('the static web app redirects /accessibility permanently to the article in the knowledge base', () => {
  const rules = readStaticWebAppConfig().routes.filter(({ route }) => route === '/accessibility')

  expect(rules).toEqual([
    { route: '/accessibility', redirect: '/kb/accessibility', statusCode: 301 },
  ])
})

test('/accessibility leads to the article in the knowledge base on other servers, too', async ({
  page,
}) => {
  await page.goto('/accessibility')

  await expect(page).toHaveURL('/kb/accessibility')
})

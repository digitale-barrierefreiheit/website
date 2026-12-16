/**
 * Nuxt configuration of the website: head, modules, styles and the Nitro build for Azure Static
 * Web Apps with prerendering of all routes. See https://nuxt.com/docs/api/configuration/nuxt-config.
 *
 * @module
 */
import { defineNuxtConfig } from 'nuxt/config'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { SECURITY_HEADERS } from './app/security-headers'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'de',
      },
      title: 'Digitale Barrierefreiheit e.V.',
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
        },
      ],
    },
  },

  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/test-utils/module'],
  typescript: {
    nodeTsConfig: {
      include: ['../playwright.config.ts', '../vitest.config.ts'],
    },
  },
  nitro: {
    preset: 'azure',
    azure: {
      config: {
        platform: {
          os: 'linux',
          apiRuntime: 'node:22',
        },
        globalHeaders: { ...SECURITY_HEADERS },
        trailingSlash: 'never',
        routes: [
          {
            route: '/MFASetup',
            methods: ['get'],
            redirect: 'https://aka.ms/MFASetup?tenantId=ac15cb84-808c-4369-be40-35d1df7f7824',
            statusCode: 301,
          },
          {
            route: '/accessibility',
            redirect: '/kb/accessibility',
            statusCode: 301,
          },
        ],
      },
    },
    routeRules: {
      '/**': { prerender: true },
      '/MFASetup': {
        redirect: 'https://aka.ms/MFASetup?tenantId=ac15cb84-808c-4369-be40-35d1df7f7824',
      },
      '/accessibility': {
        redirect: { to: '/kb/accessibility', statusCode: 301 },
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./app', import.meta.url)),
      },
    },
  },
})

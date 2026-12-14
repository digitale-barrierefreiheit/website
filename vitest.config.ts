/**
 * Vitest configuration for the unit and component tests. The end-to-end tests of the built site
 * (`*.e2e.spec.ts`) run with Playwright instead.
 *
 * @module
 */
import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import nuxtConfig from './nuxt.config'

export default mergeConfig(
  nuxtConfig.vite,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, '**/*.e2e.spec.ts'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      reporters: process.env.CI ? ['default', 'junit'] : ['default'],
      outputFile: {
        junit: './junit/unit.xml',
      },
    },
  }),
)

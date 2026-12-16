/**
 * Vitest configuration for the unit and component tests. Tests next to components, layouts and
 * pages run in the Nuxt environment, which compiles Vue components and provides the auto-imports
 * of Nuxt; all other tests are plain unit tests. The end-to-end tests of the built site
 * (`*.e2e.spec.ts`) run with Playwright instead.
 *
 * @module
 */
import { fileURLToPath } from 'node:url'
import { defineVitestProject } from '@nuxt/test-utils/config'
import { configDefaults, defineConfig } from 'vitest/config'

/**
 * Test files of components, layouts and pages and of the error page `app/error.vue`, which need the
 * Nuxt environment.
 */
const COMPONENT_TESTS = [
  'app/{components,layouts,pages}/**/__tests__/*.spec.ts',
  'app/__tests__/error.spec.ts',
]

/**
 * Test files that Vitest never runs: the end-to-end tests of the built site.
 */
const EXCLUDED_TESTS = [...configDefaults.exclude, '**/*.e2e.spec.ts']

export default defineConfig({
  test: {
    root: fileURLToPath(new URL('./', import.meta.url)),
    reporters: process.env.CI ? ['default', 'junit'] : ['default'],
    outputFile: {
      junit: './junit/unit.xml',
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['**/__tests__/*.spec.ts'],
          exclude: [...EXCLUDED_TESTS, ...COMPONENT_TESTS],
          environment: 'node',
        },
      },
      await defineVitestProject({
        test: {
          name: 'components',
          include: COMPONENT_TESTS,
          exclude: EXCLUDED_TESTS,
          environment: 'nuxt',
          environmentOptions: { nuxt: { domEnvironment: 'jsdom' } },
        },
      }),
    ],
  },
})

import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import nuxtConfig from './nuxt.config'

export default mergeConfig(
  nuxtConfig.vite,
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      reporter: process.env.CI ? ['verbose', 'junit'] : ['verbose'],
      outputFile: {
        junit: './test-results.xml',
      },
      env: {
        CHROME_PATH: process.env.CHROME_PATH,
        CHROME_FLAGS: process.env.CHROME_FLAGS,
      },
    },
  }),
)

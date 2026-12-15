// @ts-check
/**
 * ESLint configuration: the rules for Vue, TypeScript and Nuxt that the module `@nuxt/eslint`
 * generates for this project. Formatting is left to Prettier, so rules on formatting that
 * contradict it are switched off.
 *
 * @module
 */
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    name: 'app/ignored-files',
    ignores: ['.output/**', '.nuxt/**', 'junit/**', 'test-results/**', 'playwright-report/**'],
  },
  {
    name: 'app/formatting-by-prettier',
    rules: {
      'vue/html-self-closing': 'off',
    },
  },
)

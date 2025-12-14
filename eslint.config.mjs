// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import stylistic from '@stylistic/eslint-plugin'

export default withNuxt(
  {
    files: ['**/*.vue', '**/*.ts', './nuxt.config.ts'],
    rules: {
      'no-console': [
        'error',
        {
          allow: ['error'],
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
    },
    ignores: [
      'scripts/**/*.ts',
      'functions/**/*.ts',
    ],
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'warn',
      'vue/no-multiple-template-root': 'error',
      'vue/require-v-for-key': 'error',
      'vue/no-use-v-if-with-v-for': 'error',
      '@typescript-eslint/no-unused-vars': 'off',
    },
  },
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: false,
  }),
)
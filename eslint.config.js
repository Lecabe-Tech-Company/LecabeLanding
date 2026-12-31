import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import typescript from '@vue/eslint-config-typescript'

export default [
  js.configs.recommended,
  ...vue.configs['flat/recommended'],
  ...typescript(),
  {
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      globals: { URL: 'readonly', console: 'readonly' }
    }
  },
  {
    ignores: ['dist', 'dist-ssr', 'node_modules', '.cursor']
  }
]


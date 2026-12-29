import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import pluginN from 'eslint-plugin-n'
import globals from 'globals'

export default defineConfig([
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores(['.next/**', '.open-next/**', 'out/**', 'build/**', 'next-env.d.ts', 'pages.backup/**', 'coverage/**', 'coverage/lcov-report/**']),
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      n: pluginN,
    },
    languageOptions: {
      parserOptions: {
        project: true,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }],
      'no-console': 'error',
      'n/no-unpublished-import': [
        'error',
        {
          allowModules: ['@testing-library/react'],
        },
      ],
    },
  },
])
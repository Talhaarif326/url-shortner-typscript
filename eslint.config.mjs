import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      globals: globals.node,
    },
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  eslintConfigPrettier,
]);

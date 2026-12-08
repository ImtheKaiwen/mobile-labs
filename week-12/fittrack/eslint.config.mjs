import { defineConfig } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat.js';
import globals from 'globals';

export default defineConfig([
  expoConfig,
  {
    languageOptions: { globals: globals.node },
    ignores: ['dist/*', 'node_modules/*'],
  },
]);

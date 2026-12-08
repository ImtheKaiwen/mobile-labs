import { defineConfig, globalIgnores } from 'eslint/config';
import expoConfig from 'eslint-config-expo/flat.js';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist/**', 'node_modules/**', '.expo/**']),
  expoConfig,
  {
    languageOptions: { globals: globals.node },
    rules: { 'import/named': 'error' },
  },
]);

const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

const sdkMessage = 'Import from @/services/firebase/sdk inside a repository instead.';

module.exports = defineConfig([
  expoConfig,
  { files: ['jest.setup.js'], languageOptions: { globals: { jest: 'readonly' } } },
  { ignores: ['dist/*', 'coverage/*', '.expo/*'] },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/services/firebase/**'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['firebase/*', '@react-native-firebase/*'], message: sdkMessage },
          ],
        },
      ],
    },
  },
  {
    // The domain layer holds plain rules, so it must not know about React or Firebase.
    files: ['src/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: ['react*', '@/features/*', '@/services/*', '@/shared/*'] }],
    },
  },
]);

import { existsSync } from 'node:fs';
import type { ExpoConfig } from 'expo/config';

// Real Firebase app files are git-ignored. Without them the build uses placeholders
// that only work with the local Firebase emulators.
const firebaseFile = (real: string, placeholder: string) => (existsSync(real) ? real : placeholder);

const config: ExpoConfig = {
  name: 'Watani Auto',
  slug: 'watani-auto',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'wataniauto',
  userInterfaceStyle: 'dark',
  backgroundColor: '#181B20',
  ios: {
    bundleIdentifier: 'com.wataniauto.assessment',
    supportsTablet: true,
    googleServicesFile: firebaseFile(
      './GoogleService-Info.plist',
      './firebase/placeholder/GoogleService-Info.plist',
    ),
  },
  android: {
    package: 'com.wataniauto.assessment',
    adaptiveIcon: {
      backgroundColor: '#181B20',
      foregroundImage: './assets/images/android-icon-foreground.png',
    },
    googleServicesFile: firebaseFile(
      './google-services.json',
      './firebase/placeholder/google-services.json',
    ),
  },
  // Single-page output, so Firebase Hosting can serve the site as static files.
  web: { output: 'single', favicon: './assets/images/favicon.png' },
  plugins: [
    'expo-router',
    ['expo-localization', { supportsRTL: true, supportedLocales: ['en', 'ar'] }],
    ['expo-splash-screen', { backgroundColor: '#181B20', image: './assets/images/splash-icon.png', imageWidth: 120 }],
    // React Native Firebase 27 gets Firebase through Swift Package Manager, which needs dynamic frameworks.
    [
      'expo-build-properties',
      {
        // Firebase Auth for Android is compiled with a newer Kotlin than React Native's default.
        android: { kotlinVersion: '2.3.21' },
        ios: { useFrameworks: 'dynamic' },
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission: 'Watani Auto uses the photo you choose to verify your booking documents.',
        cameraPermission: false,
        microphonePermission: false,
      },
    ],
    '@react-native-firebase/app',
    '@react-native-firebase/auth',
  ],
  experiments: { typedRoutes: true, reactCompiler: true },
};

export default config;

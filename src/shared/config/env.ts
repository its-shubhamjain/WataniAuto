import { z } from 'zod';

const envSchema = z.object({
  useEmulators: z.enum(['true', 'false']).transform((value) => value === 'true'),
  firebase: z.object({
    apiKey: z.string().min(1),
    authDomain: z.string().min(1),
    projectId: z.string().min(1),
    storageBucket: z.string().min(1),
    appId: z.string().min(1),
  }),
});

// Expo replaces each EXPO_PUBLIC_ name at build time, so every one must be written out in full.
export const env = envSchema.parse({
  useEmulators: process.env.EXPO_PUBLIC_USE_FIREBASE_EMULATORS,
  firebase: {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  },
});

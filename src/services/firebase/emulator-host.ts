import { Platform } from 'react-native';

export const EMULATOR_PORTS = { auth: 9099, firestore: 8080, storage: 9199 } as const;

/** The Android emulator reaches the computer it runs on through 10.0.2.2, not localhost. */
export const emulatorHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';

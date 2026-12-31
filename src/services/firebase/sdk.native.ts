/**
 * Android and iOS entry: React Native Firebase. It reads its project settings from
 * google-services.json and GoogleService-Info.plist, not from the environment variables.
 * Keep the export list identical to `sdk.ts`.
 */
import { connectAuthEmulator, getAuth } from '@react-native-firebase/auth';
import { connectFirestoreEmulator, getFirestore } from '@react-native-firebase/firestore';
import { connectStorageEmulator, getStorage } from '@react-native-firebase/storage';

import { env } from '@/shared/config/env';

import { EMULATOR_PORTS, emulatorHost } from './emulator-host';

export const auth = getAuth();
export const db = getFirestore();
export const storage = getStorage();

if (env.useEmulators) {
  connectAuthEmulator(auth, `http://${emulatorHost}:${EMULATOR_PORTS.auth}`, { disableWarnings: true });
  connectFirestoreEmulator(db, emulatorHost, EMULATOR_PORTS.firestore);
  connectStorageEmulator(storage, emulatorHost, EMULATOR_PORTS.storage);
}

export {
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  deleteUser,
  EmailAuthProvider,
  linkWithCredential,
  onAuthStateChanged,
  PhoneAuthProvider,
  reauthenticateWithCredential,
  reload,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile,
} from '@react-native-firebase/auth';
export {
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from '@react-native-firebase/firestore';

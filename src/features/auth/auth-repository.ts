import { z } from 'zod';

import { sendPhoneCode } from '@/services/firebase/phone-verification';
import {
  auth,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  db,
  doc,
  getDoc,
  linkWithCredential,
  PhoneAuthProvider,
  sendPasswordResetEmail,
  serverTimestamp,
  setDoc,
  signInWithEmailAndPassword,
  updateProfile,
} from '@/services/firebase/sdk';

import type { LoginValues, RegisterValues } from './auth-schemas';

const COUNTRY_CODE = '+966';
const phoneSchema = z.object({ phone: z.string() });

function currentUser() {
  if (!auth.currentUser) throw new Error('This action needs a signed-in user');
  return auth.currentUser;
}

export const authRepository = {
  login: async ({ email, password }: LoginValues) => {
    await signInWithEmailAndPassword(auth, email, password);
  },

  register: async ({ email, password, firstName, lastName, mobile }: RegisterValues) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: `${firstName} ${lastName}` });
    await setDoc(doc(db, 'users', user.uid), {
      firstName,
      lastName,
      email,
      phone: `${COUNTRY_CODE}${mobile}`,
      createdAt: serverTimestamp(),
    });
  },

  sendResetLink: (email: string) => sendPasswordResetEmail(auth, email),
  resetPassword: (code: string, password: string) => confirmPasswordReset(auth, code, password),

  /** The number given at registration, before it is verified. */
  getPendingPhone: async () => {
    const snapshot = await getDoc(doc(db, 'users', currentUser().uid));
    return phoneSchema.parse(snapshot.data()).phone;
  },
  sendPhoneCode,
  confirmPhone: async (verificationId: string, code: string) => {
    await linkWithCredential(currentUser(), PhoneAuthProvider.credential(verificationId, code));
  },
};

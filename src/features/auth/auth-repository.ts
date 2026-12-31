import { z } from 'zod';

import { fullPhoneNumber } from '@/domain/phone';
import { sendPhoneCode } from '@/services/firebase/phone-verification';
import {
  auth,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  db,
  deleteField,
  deleteUser,
  doc,
  getDoc,
  linkWithCredential,
  PhoneAuthProvider,
  sendPasswordResetEmail,
  serverTimestamp,
  setDoc,
  signInWithEmailAndPassword,
  updateDoc,
  updateProfile,
} from '@/services/firebase/sdk';

import type { LoginValues, PhoneValues, RegisterValues } from './auth-schemas';
import { canReceiveCode } from '@/services/firebase/test-phones';

const phoneSchema = z.object({ phone: z.string().optional() });

function currentUser() {
  if (!auth.currentUser) throw new Error('This action needs a signed-in user');
  return auth.currentUser;
}

export const authRepository = {
  login: async ({ email, password }: LoginValues) => {
    await signInWithEmailAndPassword(auth, email, password);
  },

  register: async ({ email, password, firstName, lastName, country, mobile }: RegisterValues) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    try {
      await setDoc(doc(db, 'users', user.uid), {
        firstName,
        lastName,
        email,
        ...(mobile && { phone: fullPhoneNumber(country, mobile) }),
        createdAt: serverTimestamp(),
      });
      await updateProfile(user, { displayName: `${firstName} ${lastName}` });
    } catch (error) {
      // An account without a profile cannot be used, and would block a second try with the same email.
      await deleteUser(user).catch(() => undefined);
      throw error;
    }
  },

  sendResetLink: (email: string) => sendPasswordResetEmail(auth, email),
  resetPassword: (code: string, password: string) => confirmPasswordReset(auth, code, password),

  /** The number given at registration, before it is verified. Null when none was given. */
  getPendingPhone: async () => {
    const snapshot = await getDoc(doc(db, 'users', currentUser().uid));
    return phoneSchema.parse(snapshot.data()).phone ?? null;
  },
  /** An empty number removes the saved one. The rules refuse this once the number is verified. */
  changePhone: async ({ country, mobile }: PhoneValues) => {
    const phone = mobile ? fullPhoneNumber(country, mobile) : deleteField();
    await updateDoc(doc(db, 'users', currentUser().uid), { phone });
  },
  sendPhoneCode: async (phone: string) => {
    if (!canReceiveCode(phone)) throw Object.assign(new Error('Not a test number'), { code: 'app/test-phone-only' });
    return sendPhoneCode(phone);
  },
  confirmPhone: async (verificationId: string, code: string) => {
    await linkWithCredential(currentUser(), PhoneAuthProvider.credential(verificationId, code));
  },
};

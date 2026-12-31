import { verifyPhoneNumber } from '@react-native-firebase/auth';

import { auth } from './sdk.native';

/** Texts a code to the phone and returns the id needed to confirm it. The native SDK checks the app itself. */
export async function sendPhoneCode(phone: string): Promise<string> {
  const { verificationId, error } = await verifyPhoneNumber(auth, phone);
  if (error) throw error;
  return verificationId;
}

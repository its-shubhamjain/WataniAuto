import { verifyPhoneNumber } from '@react-native-firebase/auth';

import { auth } from './sdk.native';
import { usesTestPhonesOnly } from './test-phones';

// Skips reCAPTCHA. Firebase then accepts only the test numbers saved in its console, and never sends an SMS.
if (usesTestPhonesOnly) auth.settings.appVerificationDisabledForTesting = true;

/**
 * By default Android spends 20 seconds trying to read the SMS itself, and ignores a new request for the
 * same number until then. The user types the code here, so that wait is cut to the shortest allowed.
 */
const AUTO_READ_SECONDS = 1;

/** Texts a code to the phone and returns the id needed to confirm it. The native SDK checks the app itself. */
export function sendPhoneCode(phone: string): Promise<string> {
  return new Promise((resolve, reject) => {
    verifyPhoneNumber(auth, phone, AUTO_READ_SECONDS).on('state_changed', ({ verificationId, error }) => {
      if (error) reject(error);
      else resolve(verificationId);
    });
  });
}

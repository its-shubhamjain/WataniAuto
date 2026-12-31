import { PhoneAuthProvider, RecaptchaVerifier } from 'firebase/auth';

import { auth } from './sdk';
import { usesTestPhonesOnly } from './test-phones';

// Skips reCAPTCHA. Firebase then accepts only the test numbers saved in its console, and never sends an SMS.
// Development needs it too, because Firebase refuses reCAPTCHA from localhost for phone codes.
if (__DEV__ || usesTestPhonesOnly) auth.settings.appVerificationDisabledForTesting = true;

/** Texts a code to the phone and returns the id needed to confirm it. The web must pass an invisible reCAPTCHA first. */
export async function sendPhoneCode(phone: string): Promise<string> {
  const container = document.body.appendChild(document.createElement('div'));
  const verifier = new RecaptchaVerifier(auth, container, { size: 'invisible' });
  try {
    return await new PhoneAuthProvider(auth).verifyPhoneNumber(phone, verifier);
  } finally {
    verifier.clear();
    container.remove();
  }
}

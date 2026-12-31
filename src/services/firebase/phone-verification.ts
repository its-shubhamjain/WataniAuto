import { PhoneAuthProvider, RecaptchaVerifier } from 'firebase/auth';

import { auth } from './sdk';

// Firebase refuses reCAPTCHA from localhost for phone codes. Skipping it works only with the test numbers
// saved in the Firebase console, and never in a production build.
if (__DEV__) auth.settings.appVerificationDisabledForTesting = true;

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

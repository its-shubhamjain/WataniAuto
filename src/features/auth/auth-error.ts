import type { Translations } from '@/shared/i18n/en';

export type ErrorKey = `errors.${keyof Translations['errors'] & string}`;

const byCode: Record<string, ErrorKey> = {
  'auth/invalid-credential': 'errors.wrongLogin',
  'auth/wrong-password': 'errors.wrongLogin',
  'auth/user-not-found': 'errors.wrongLogin',
  'auth/email-already-in-use': 'errors.emailInUse',
  'auth/credential-already-in-use': 'errors.phoneInUse',
  'auth/account-exists-with-different-credential': 'errors.phoneInUse',
  'auth/invalid-verification-code': 'errors.wrongCode',
  'auth/code-expired': 'errors.expired',
  'auth/session-expired': 'errors.expired',
  'auth/expired-action-code': 'errors.expired',
  'auth/invalid-action-code': 'errors.expired',
  'app/test-phone-only': 'errors.testPhoneOnly',
  'auth/invalid-phone-number': 'errors.codeNotSent',
  'auth/operation-not-allowed': 'errors.codeNotSent',
  'auth/quota-exceeded': 'errors.tooMany',
  'auth/too-many-requests': 'errors.tooMany',
  'auth/network-request-failed': 'errors.offline',
};

/** Both Firebase SDKs use the same `auth/...` codes. */
export function authErrorKey(error: unknown): ErrorKey {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : '';
  const key = byCode[code];
  if (!key && __DEV__) console.warn('Unknown sign-in error:', code || error);
  return key ?? 'errors.unknown';
}

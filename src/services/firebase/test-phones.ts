const TEST_PHONES = (process.env.EXPO_PUBLIC_TEST_PHONES ?? '')
  .split(',')
  .map((phone) => phone.trim())
  .filter(Boolean);

/** True when `.env` lists test numbers, so the app must never send a paid SMS. */
export const usesTestPhonesOnly = TEST_PHONES.length > 0;

/** When test numbers are listed in `.env`, no other number gets a code, so no paid SMS is sent. */
export const canReceiveCode = (phone: string, testPhones = TEST_PHONES) =>
  testPhones.length === 0 || testPhones.includes(phone);

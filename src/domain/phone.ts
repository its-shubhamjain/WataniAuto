/** The same numbers are accepted in firestore.rules. */
export const PHONE_COUNTRIES = {
  SA: { dialCode: '+966', digits: 9, pattern: /^5\d{8}$/ },
  IN: { dialCode: '+91', digits: 10, pattern: /^[6-9]\d{9}$/ },
} as const;

export type PhoneCountry = keyof typeof PHONE_COUNTRIES;

export const isMobileNumber = (country: PhoneCountry, mobile: string) => PHONE_COUNTRIES[country].pattern.test(mobile);

export const fullPhoneNumber = (country: PhoneCountry, mobile: string) => `${PHONE_COUNTRIES[country].dialCode}${mobile}`;

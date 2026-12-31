import { z } from 'zod';

import { brokenPasswordRules, type PasswordRule } from '@/domain/password';
import { fullPhoneNumber, isMobileNumber, type PhoneCountry } from '@/domain/phone';

import type { ErrorKey } from './auth-error';
import { canReceiveCode } from '@/services/firebase/test-phones';

const message = (key: ErrorKey) => key;

const passwordMessages: Record<PasswordRule, ErrorKey> = {
  length: 'errors.passwordLength',
  uppercase: 'errors.passwordUppercase',
  lowercase: 'errors.passwordLowercase',
  number: 'errors.passwordNumber',
  special: 'errors.passwordSpecial',
};

const mobileMessages: Record<PhoneCountry, ErrorKey> = { SA: 'errors.mobile', IN: 'errors.mobileIndia' };

const phoneFields = { country: z.enum(['SA', 'IN']), mobile: z.string() };

export type PhoneValues = { country: PhoneCountry; mobile: string };

function mobileError({ country, mobile }: PhoneValues): ErrorKey | undefined {
  if (mobile === '') return undefined;
  if (!isMobileNumber(country, mobile)) return mobileMessages[country];
  return canReceiveCode(fullPhoneNumber(country, mobile)) ? undefined : 'errors.testPhoneOnly';
}

// The number is optional, but one that is given must be correct and able to get a code.
const mobileCheck = {
  check: (values: PhoneValues) => mobileError(values) === undefined,
  options: {
    path: ['mobile'],
    error: ({ input }: { input?: unknown }) => mobileError(input as PhoneValues),
    // Without this, the check waits until every other field is correct.
    when: () => true,
  },
};

const required = z.string().trim().min(1, message('errors.required'));
const email = required.pipe(z.email(message('errors.email')));
const newPassword = z.string().superRefine((value, context) => {
  const [firstBroken] = brokenPasswordRules(value);
  if (firstBroken) context.addIssue({ code: 'custom', message: passwordMessages[firstBroken] });
});

const passwordsMatch = {
  check: (values: { password: string; confirmPassword: string }) => values.password === values.confirmPassword,
  options: { path: ['confirmPassword'], message: message('errors.passwordMatch') },
};

export const loginSchema = z.object({ email, password: z.string().min(1, message('errors.required')) });

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({ password: newPassword, confirmPassword: z.string() })
  .refine(passwordsMatch.check, passwordsMatch.options);

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, message('errors.required')),
    password: newPassword,
    confirmPassword: z.string(),
  })
  .refine(passwordsMatch.check, passwordsMatch.options);

export const profileSchema = z.object({ firstName: required, lastName: required, city: z.string().trim() });

export const registerSchema = z
  .object({
    firstName: required,
    lastName: required,
    email,
    ...phoneFields,
    password: newPassword,
    confirmPassword: z.string(),
    acceptsTerms: z.boolean().refine((accepted) => accepted, message('errors.terms')),
  })
  .refine(mobileCheck.check, mobileCheck.options)
  .refine(passwordsMatch.check, passwordsMatch.options);

export const phoneSchema = z.object(phoneFields).refine(mobileCheck.check, mobileCheck.options);

export type LoginValues = z.infer<typeof loginSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;

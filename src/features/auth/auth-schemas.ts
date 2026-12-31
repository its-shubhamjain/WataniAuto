import { z } from 'zod';

import { brokenPasswordRules, type PasswordRule } from '@/domain/password';

import type { ErrorKey } from './auth-error';

const message = (key: ErrorKey) => key;

const passwordMessages: Record<PasswordRule, ErrorKey> = {
  length: 'errors.passwordLength',
  uppercase: 'errors.passwordUppercase',
  lowercase: 'errors.passwordLowercase',
  number: 'errors.passwordNumber',
  special: 'errors.passwordSpecial',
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
    mobile: z.string().regex(/^5\d{8}$/, message('errors.mobile')),
    password: newPassword,
    confirmPassword: z.string(),
    acceptsTerms: z.boolean().refine((accepted) => accepted, message('errors.terms')),
  })
  .refine(passwordsMatch.check, passwordsMatch.options);

export type LoginValues = z.infer<typeof loginSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
export type ProfileValues = z.infer<typeof profileSchema>;

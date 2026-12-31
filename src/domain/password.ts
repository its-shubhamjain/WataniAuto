export type PasswordRule = 'length' | 'uppercase' | 'lowercase' | 'number' | 'special';

const checks: Record<PasswordRule, (password: string) => boolean> = {
  length: (password) => password.length >= 8 && password.length <= 15,
  uppercase: (password) => /[A-Z]/.test(password),
  lowercase: (password) => /[a-z]/.test(password),
  number: (password) => /\d/.test(password),
  special: (password) => /[^A-Za-z0-9\s]/.test(password),
};

/** The rules a password still breaks, so the form can say exactly what to fix. */
export const brokenPasswordRules = (password: string) =>
  (Object.keys(checks) as PasswordRule[]).filter((rule) => !checks[rule](password));

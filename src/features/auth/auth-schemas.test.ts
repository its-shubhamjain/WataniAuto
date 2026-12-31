import { registerSchema } from './auth-schemas';

const valid = {
  firstName: 'Sara',
  lastName: 'Ali',
  email: 'sara@example.com',
  mobile: '512345678',
  password: 'Watani@2026',
  confirmPassword: 'Watani@2026',
  acceptsTerms: true,
};

const errorsFor = (changes: Partial<typeof valid>) => {
  const result = registerSchema.safeParse({ ...valid, ...changes });
  return result.success ? [] : result.error.issues.map((issue) => [issue.path[0], issue.message]);
};

test('accepts a complete registration', () => {
  expect(errorsFor({})).toEqual([]);
});

test.each([
  [{ firstName: ' ' }, 'firstName', 'errors.required'],
  [{ email: 'sara@' }, 'email', 'errors.email'],
  [{ mobile: '0512345678' }, 'mobile', 'errors.mobile'],
  [{ confirmPassword: 'Different@1' }, 'confirmPassword', 'errors.passwordMatch'],
  [{ acceptsTerms: false }, 'acceptsTerms', 'errors.terms'],
])('rejects %p', (changes, field, message) => {
  expect(errorsFor(changes)).toContainEqual([field, message]);
});

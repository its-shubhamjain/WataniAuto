import { registerSchema } from './auth-schemas';

const valid = {
  firstName: 'Sara',
  lastName: 'Ali',
  email: 'sara@example.com',
  country: 'SA',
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

test('accepts an Indian mobile number', () => {
  expect(errorsFor({ country: 'IN', mobile: '9876543210' })).toEqual([]);
});

test('accepts a registration without a mobile number', () => {
  expect(errorsFor({ mobile: '' })).toEqual([]);
});

test('shows the mobile error together with the others', () => {
  const errors = errorsFor({ firstName: ' ', mobile: '1' });
  expect(errors).toContainEqual(['firstName', 'errors.required']);
  expect(errors).toContainEqual(['mobile', 'errors.mobile']);
});

test.each([
  [{ firstName: ' ' }, 'firstName', 'errors.required'],
  [{ email: 'sara@' }, 'email', 'errors.email'],
  [{ mobile: '0512345678' }, 'mobile', 'errors.mobile'],
  [{ country: 'IN' }, 'mobile', 'errors.mobileIndia'],
  [{ confirmPassword: 'Different@1' }, 'confirmPassword', 'errors.passwordMatch'],
  [{ acceptsTerms: false }, 'acceptsTerms', 'errors.terms'],
])('rejects %p', (changes, field, message) => {
  expect(errorsFor(changes)).toContainEqual([field, message]);
});

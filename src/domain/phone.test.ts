import { fullPhoneNumber, isMobileNumber } from './phone';

test.each([
  ['SA', '512345678', true],
  ['SA', '0512345678', false],
  ['SA', '9876543210', false],
  ['IN', '9876543210', true],
  ['IN', '09876543210', false],
  ['IN', '5123456789', false],
  ['IN', '512345678', false],
] as const)('%s number %s is valid: %s', (country, mobile, valid) => {
  expect(isMobileNumber(country, mobile)).toBe(valid);
});

test('adds the country code', () => {
  expect(fullPhoneNumber('SA', '512345678')).toBe('+966512345678');
  expect(fullPhoneNumber('IN', '9876543210')).toBe('+919876543210');
});

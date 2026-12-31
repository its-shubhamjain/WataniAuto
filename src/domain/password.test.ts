import { brokenPasswordRules } from './password';

test('accepts a password that meets every rule', () => {
  expect(brokenPasswordRules('Watani@2026')).toEqual([]);
});

test.each([
  ['Wa@1', ['length']],
  ['Watani@20261234567', ['length']],
  ['watani@2026', ['uppercase']],
  ['WATANI@2026', ['lowercase']],
  ['Watani@auto', ['number']],
  ['Watani2026', ['special']],
  ['', ['length', 'uppercase', 'lowercase', 'number', 'special']],
])('%p breaks %p', (password, expected) => {
  expect(brokenPasswordRules(password)).toEqual(expected);
});

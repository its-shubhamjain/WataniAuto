import { canReceiveCode } from './test-phones';

test('only listed numbers get a code', () => {
  expect(canReceiveCode('+966500000001', ['+966500000001'])).toBe(true);
  expect(canReceiveCode('+966512345678', ['+966500000001'])).toBe(false);
});

test('every number gets a code when none are listed', () => {
  expect(canReceiveCode('+966512345678', [])).toBe(true);
});

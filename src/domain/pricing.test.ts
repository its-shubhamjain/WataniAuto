import { priceWithVat } from './pricing';

test('adds 15% VAT to the price', () => {
  expect(priceWithVat(9_858_500)).toEqual({ price: 9_858_500, vat: 1_478_775, total: 11_337_275 });
});

test('rounds VAT to a whole halala', () => {
  expect(priceWithVat(33).vat).toBe(5);
});

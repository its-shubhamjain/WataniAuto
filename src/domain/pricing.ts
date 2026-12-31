const VAT_PERCENT = 15;

/** Prices are in halalas (1 SAR = 100 halalas), so the sums use whole numbers and never drift. */
export function priceWithVat(price: number) {
  const vat = Math.round((price * VAT_PERCENT) / 100);
  return { price, vat, total: price + vat };
}

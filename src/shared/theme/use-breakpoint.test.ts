import { breakpointForWidth } from './use-breakpoint';

test.each([
  [390, 'mobile'],
  [767, 'mobile'],
  [768, 'tablet'],
  [1199, 'tablet'],
  [1200, 'desktop'],
])('width %i is %s', (width, expected) => {
  expect(breakpointForWidth(width)).toBe(expected);
});

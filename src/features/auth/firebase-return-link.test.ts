import { redirectSystemPath } from '@/app/+native-intent';

const returnLink = 'app-1-134-ios-76f://firebaseauth/link?deep_link_id=https%3A%2F%2Fexample.com';

test('the link that ends the robot check does not open a page', () => {
  expect(redirectSystemPath({ path: returnLink, initial: false })).toBeNull();
  expect(redirectSystemPath({ path: returnLink, initial: true })).toBe('/');
});

test('other links still open their page', () => {
  for (const path of ['wataniauto://models/mg-5', '/models/mg-5', 'wataniauto://info/firebaseauth']) {
    expect(redirectSystemPath({ path, initial: false })).toBe(path);
  }
});

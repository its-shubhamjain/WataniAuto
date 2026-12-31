# Learnings

## Phase 1: foundation

- **Platform files:** Metro picks `sdk.native.ts` on phones and `sdk.ts` on web. TypeScript only reads
  `sdk.ts`, so a test checks that both export the same names.
- **Config first, native second:** `app.config.ts` generates the `ios` and `android` folders. In RN CLI
  you would edit those folders by hand.
- **Guards:** `Stack.Protected` removes screens a visitor may not open. `redirectTo` says where they go
  instead. Without it, choosing a language opened the login screen.
- **Right-to-left:** the web flips when `dir` changes. Native apps need one reload.

**Interview questions**

1. Why use two Firebase SDKs, and how do you stop them drifting apart?
2. What is the difference between Expo Go and a development build?
3. Why is a Firebase web API key safe to publish, when a service account key is not?

## Phase 2: design system and Onboarding

- **Guards instead of redirects:** the login form never navigates. Signing in changes the session, and
  the guards in the root layout move the user on.
- **One schema per form:** Zod checks the values and returns translation keys, so errors work in both languages.
- **One hidden input behind six OTP boxes:** paste and SMS autofill keep working.
- **Rules check the data, not only the owner:** a user cannot add a `role` field to their own profile.

**Interview questions**

1. Why is it risky to rely on form validation without Firestore rules?
2. Why does the forgot-password screen not say whether an email has an account?
3. What goes wrong if each OTP box is its own input?

## Phases 3 to 6: navigation, Firebase and the main modules

- **URL as state:** the body-type filter is a URL parameter, so refresh, back and sharing all work.
- **Rules can check business data:** a booking must repeat the catalogue price exactly. This replaces a
  server function for a simple rule.
- **Live and cached reads:** the catalogue is cached for ten minutes. An open booking uses a listener,
  so an approval by staff appears at once.
- **Text direction:** native apps swap left and right in Arabic, and browsers do not.

**Interview questions**

1. When can Firestore rules replace a Cloud Function, and when can they not?
2. Why store the car's price in the booking, instead of reading it from the car each time?
3. Why is the user id part of the bookings query key?

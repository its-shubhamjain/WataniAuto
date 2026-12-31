# Firebase integration

| Service | Used for |
| --- | --- |
| Authentication | Email and password login, mobile number verification by SMS, password reset |
| Firestore | Catalogue, news, user profiles, bookings and document status |
| Storage | Photos of booking documents |

There are no custom server functions. The security rules in `firebase/` do the server-side checks,
and `scripts/review-documents.mjs` does the staff's part.

## Connect a real project

Steps 1 to 3 happen in the Firebase console. Uploads and real SMS codes need the Blaze plan, which
needs a billing account.

1. Create a project. Turn on Email/Password and Phone sign-in, then create Firestore and Storage.
2. Add three apps: Android and iOS, both named `com.wataniauto.assessment`, and web. For phone
   sign-in on Android, add the signing key's SHA-1 and SHA-256.
3. Put `google-services.json` and `GoogleService-Info.plist` in the project root.
4. Copy the web app's values into `.env`, and set `EXPO_PUBLIC_USE_FIREBASE_EMULATORS=false`.
5. Deploy the rules and indexes:
   `npx firebase-tools@16 deploy --only firestore,storage --project <project-id>`
6. Sign in with `gcloud auth application-default login`, because the scripts do not use the Firebase
   login. Then fill the sample catalogue: `node scripts/seed.mjs --live <project-id>`
7. Rebuild the apps, because the native files are read at build time.

Steps 5 and 6 change the live project.

Phone codes, test numbers included, need Saudi Arabia allowed in Authentication > Settings > SMS
region policy. For testing, add test phone numbers in Authentication, and list the same numbers in `.env`:
`EXPO_PUBLIC_TEST_PHONES=+966500000001`. The app then refuses every other number and skips
reCAPTCHA, which makes Firebase refuse numbers that are not in its own test list. Leave the line out to
send real codes. This is set in the app, not on the server, so also set a budget alert. A test number can belong to one account at a time. On localhost only
test numbers work, because Firebase does not accept localhost for real phone codes. The password reset link
opens in the app only after its address is set in the console's email template.

## Update the live website

Run these from the project folder, in this order:

1. Check the code: `npm run typecheck`, `npm run lint` and `npm test`.
2. Build the site into `dist`, with the project settings from `.env`:
   `npx expo export --platform web --output-dir dist --clear`
3. Put `dist` online. This changes only the website, not the data or the rules:
   `npx firebase-tools@16 deploy --only hosting --project <project-id>`
4. Only when the sample cars changed, write them to Firestore:
   `node scripts/seed.mjs --live <project-id>`
5. Open the site and check it. Browsers can keep old files for up to an hour.

Deploy the site before the cars, because the car photos come from the website. To undo a release, open
Hosting in the Firebase console and roll back to an earlier one.

## Security

- The APK is signed with Android's standard debug key. A store release needs a private key.
- The values in `.env` identify the project and are public. The rules protect the data.
- No service account key is stored here. The scripts use the Google account signed in on the computer.

# AI tools and practices

**Tool:** Claude Code (Claude Opus 5.6) planned the architecture, and wrote the code, tests and
documentation in this project. It read the Figma design through the Figma connector.

**How it was directed**

- Requirements, assumptions and recommendations were kept apart, and the developer approved the plan
  and decisions before any code was written.
- Standing rules limited what the AI could do: no commits, deployments, billing or live Firebase
  changes without permission, and no secrets in the app.
- `CLAUDE.md` holds the coding rules, so every session follows the same ones.

**How the output was checked**

- Strict type checking, lint rules and unit tests.
- A scripted browser journey through every module, using local Firebase emulators.
- Requests sent straight to the emulators, to prove that the security rules refuse bad writes.
- Screenshots compared by eye on phone, tablet and desktop sizes, in English and Arabic.

**What the checks caught in AI-written work**

- Choosing a language opened the login screen instead of the tutorial.
- On phones, choosing English reloaded the app and skipped the tutorial.
- The iPhone app crashed on opening, because Firebase rejects badly formatted placeholder keys.
- A new user's name was missing on Home until the page was refreshed.
- English car names were aligned to the wrong side in Arabic.
- The iOS build settings did not match what the Firebase library needs.
- On iPhone, returning from Firebase's robot check opened "Page not found".
- Without internet, Home on Android looked empty instead of showing an error.
- The photo picker asked for camera and microphone access that the app never uses.

**Independent review by the developer**

The developer created the Firebase project and its test phone numbers, and approved the website release
and the sample data before they went live.

Code read line by line, ticked once done:

- [ ] `firebase/firestore.rules` and `storage.rules`: customers reach only their own data, cannot set
  their own price, and cannot approve their own documents.
- [ ] `src/domain`: VAT, booking steps, and when a booking can be cancelled.
- [ ] `src/features/bookings/booking-repository.ts`: booking, cancelling and document upload.
- [ ] `src/features/auth/auth-repository.ts`: registration, login and phone verification.
- [ ] `src/app/_layout.tsx`: which screens each visitor can open.
- [ ] `src/services/firebase/sdk.ts` and `sdk.native.ts`: one Firebase layer for web and phones.

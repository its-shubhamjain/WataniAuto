# Architecture

```mermaid
flowchart TD
  R[Routes: src/app] --> S[Screens: src/features]
  S --> U[Shared UI: atoms, molecules, organisms]
  S --> H[Feature hooks and providers]
  H --> D[Domain rules]
  H --> P[Repositories]
  P --> F{services/firebase/sdk}
  F -->|web| J[Firebase JS SDK]
  F -->|Android and iOS| N[React Native Firebase]
```

Dependencies point downwards. Lint rules stop screens from importing Firebase, and stop the domain
layer from importing React.

**Firebase:** both SDKs export functions with the same names, so Metro swaps one small file per
platform (`sdk.ts` or `sdk.native.ts`) and each repository is written once.

**Navigation:** `Stack.Protected` guards in `src/app/_layout.tsx` decide what a visitor can open.
Until a language is chosen, only the language screen is available.

**Local Firebase:** `.env` points at the emulators, using the placeholder project `demo-watani`. For
the real project, add `google-services.json`, `GoogleService-Info.plist` and new `.env` values.

## Data

| Collection | Who can read | Who can write |
| --- | --- | --- |
| `brands`, `models`, `posts` | Everyone | Staff only |
| `users/{id}` | Its owner | Its owner, limited to checked fields |
| `bookings/{id}` | Its owner | Owner creates at the catalogue price, and may cancel before verification |
| `bookings/{id}/documents/{type}` | Its owner | Owner uploads. Only staff approve or reject |

Document photos are in Storage under `documents/{user}/{booking}/{type}`, private to their owner,
limited to images under 5 MB. Prices are stored in halalas, as whole numbers.

## Local Firebase

`npm run emulators` needs Java 25. In a second terminal, `npm run seed` fills the sample catalogue.

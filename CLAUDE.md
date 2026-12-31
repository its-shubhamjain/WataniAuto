# Watani Auto

Expo SDK 58, React Native, strict TypeScript, Firebase. Runs on Android, iOS and web. Read AGENTS.md for Expo rules.

- Routes in `src/app` stay thin and only render a screen from `src/features`.
- Shared UI follows Atomic Design: `src/shared/ui/atoms`, `molecules`, `organisms`.
- Take colours, spacing and type from `src/shared/theme/tokens.ts`. Use `start`/`end`, never `left`/`right`.
- Put every visible string in both `en.ts` and `ar.ts`.
- Only repositories import `@/services/firebase/sdk`. Keep `sdk.ts` and `sdk.native.ts` exports identical.
- Business rules go in `src/domain`, without React or Firebase, with tests.
- Never commit, push, deploy, or change live Firebase data without being asked.

Checks: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build:web`.

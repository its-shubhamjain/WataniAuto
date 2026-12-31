# Watani Auto

Car browsing and booking app for Android, iOS and web, built with Expo, TypeScript and Firebase.

## Run it

```sh
npm install
cp .env.example .env
npm run emulators # local Firebase, needs Java 25. Keep it open
npm run seed      # in a second terminal: sample cars
npm run web       # browser
npm run ios       # needs Xcode
npm run android   # needs Android Studio
```

Expo Go cannot run this app, because it uses native Firebase code.

## Check it

```sh
npm run typecheck
npm run lint
npm test
npm run build:web
```

## Read more

- [Architecture](docs/ARCHITECTURE.md)
- [Firebase integration](docs/FIREBASE.md)
- [Requirements and known gaps](docs/REQUIREMENTS.md)
- [Decisions](docs/DECISIONS.md)
- [Learnings](docs/LEARNINGS.md)
- [AI tools and practices](docs/AI_USAGE.md)

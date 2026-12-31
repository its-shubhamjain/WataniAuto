# Decisions

| Decision | Reason | Cost |
| --- | --- | --- |
| Expo with development builds, not RN CLI | Web support is built in and native folders are generated | A config step before native code |
| React Native Firebase on mobile, JS SDK on web | The JS SDK on React Native has no phone sign-in, offline Firestore or Storage uploads | Two SDKs to keep in step |
| Dynamic iOS frameworks | React Native Firebase 27 requires them | Slower iOS builds |
| Single-page web output | Firebase Hosting can serve it as static files | Weaker search indexing |
| Alexandria font | Free, and covers English and Arabic | Not identical to Sofia Pro |

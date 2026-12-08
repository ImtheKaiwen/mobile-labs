# FitTrack

A Turkish-language Expo app for activity tracking, daily goals, route history, sensor learning, achievements, and local reminders.

## Features

- Firebase email/password sign-up, sign-in, password reset, and persistent sessions
- UID-scoped Firestore profiles, activities, and immutable earned badges
- Walking, running, and cycling with foreground GPS, step sensor when available, timer, pause/resume, and manual fallbacks
- Activity history with filters, route view, edit, delete, and privacy-conscious sharing
- Daily, 7-day, and 30-day summaries, sensor charts, six badges, personal records, and a daily goal
- Local reminders, goal/badge notifications, and system/light/dark theme selection

## Screenshots

Captured from the web build with in-memory sample data in place of Firebase.

<img src="../../docs/img/week-12-fittrack-sign-in.png" alt="week-12-fittrack-sign-in" width="240">
<img src="../../docs/img/week-12-fittrack-dashboard.png" alt="week-12-fittrack-dashboard" width="240">
<img src="../../docs/img/week-12-fittrack-history.png" alt="week-12-fittrack-history" width="240">
<img src="../../docs/img/week-12-fittrack-dashboard-dark.png" alt="week-12-fittrack-dashboard-dark" width="240">

## Setup

Requirements: Node.js 20+, npm, Expo Go (or a development build), and a Firebase project.

1. Copy `.env.example` to `.env` and add the Firebase web app configuration values. Firebase client configuration is not a server secret; never add service-account keys or private credentials.
2. In Firebase Console, enable Email/Password Authentication and create a Cloud Firestore database.
3. Publish the rules in `firestore.rules` using the Firebase Console or Firebase CLI.
4. Install and start the app:

   ```sh
   npm install --legacy-peer-deps
   npx expo start --go
   ```

The app validates Firebase configuration and displays a setup error rather than silently switching to fake data. Create a development build for device capabilities unavailable in Expo Go. Android Expo Go may not expose Pedometer; manual step entry remains available. GPS runs only while the app is foregrounded. Calories and step-distance values are estimates.

## Checks

```sh
npm run lint
npm test
npx expo-doctor
npm run export:android
npm run export:web
```

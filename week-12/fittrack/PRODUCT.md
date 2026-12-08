# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

People tracking walking, running, and cycling activity; the laboratory materials also target students learning mobile sensors, cloud identity, and data persistence.

## Product Purpose

FitTrack records completed activities, summarizes movement toward a daily step goal, and keeps activity history available to the signed-in user.

## Positioning

FitTrack combines foreground GPS route measurement, supported device step sensors, and manual-entry fallbacks with user-scoped Firebase records.

## Operating Context

Users start and pause tracking outdoors or indoors, review activity summaries and progress, and manage goals and local reminders on a mobile device.

## Capabilities and Constraints

- Expo Router, React Native, Firebase Authentication, and Cloud Firestore.
- Foreground-only location tracking; GPS distance is an estimate.
- Android Expo Go may not expose the pedometer permission, so manual steps remain available.
- Notifications are local device notifications; remote push delivery is out of scope.
- Firebase project values are supplied by the app owner through Expo public environment variables.
- Estimated calories and step-derived distance are educational approximations.

## Brand Commitments

- Product name: FitTrack.
- User-facing application language: Turkish.
- The supplied materials specify Marck Script for display headings, Andika for body text, and a lavender, blue, rose, and peach palette.

## Evidence on Hand

- Product and laboratory requirements are supplied in the attached FitTrack course documents.
- No Firebase project credentials, production user data, or production activity records were supplied.

## Product Principles

- Keep activity capture usable when a sensor or permission is unavailable.
- Keep each user's profile, activities, and achievements isolated by Firebase UID.
- Show measurement sources honestly and avoid treating estimates as exact values.
- Close location and sensor subscriptions whenever tracking pauses or ends.

## Accessibility & Inclusion

- Honor device safe areas and native platform interaction patterns.
- Keep controls comfortably tappable, label form fields, and avoid using color as the only chart signal.
- Target at least 4.5:1 contrast for normal-size text.

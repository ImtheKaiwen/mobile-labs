# Smart Campus

Report campus problems with a photo and location, stored on the device.

## Features

- Camera, gallery, GPS, reverse geocoding, map and haptics
- Persistent storage with AsyncStorage and the file system
- Extra features: status updates and report sharing

## Screenshots

<img src="../../docs/img/week-11-smart-campus-home.png" alt="week-11-smart-campus-home" width="240">
<img src="../../docs/img/week-11-smart-campus-list.png" alt="week-11-smart-campus-list" width="240">
<img src="../../docs/img/week-11-smart-campus-detail.png" alt="week-11-smart-campus-detail" width="240">

## Device notes

Camera, GPS, map, file storage and haptics need a physical phone with Expo Go and have not been tested on one yet.
The screenshots come from the web build with sample records; the web build shows coordinates instead of the map.

## Run

```bash
cd week-11/smart-campus
npm install --legacy-peer-deps
npx expo start
```

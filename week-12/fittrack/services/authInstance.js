// The web build of firebase/auth has no getReactNativePersistence; it persists
// sessions in the browser by default, so only native needs an explicit setup.
export function createAuth({ platform, app, sdk, storage }) {
  if (platform === 'web') return sdk.getAuth(app);
  try {
    return sdk.initializeAuth(app, {
      persistence: sdk.getReactNativePersistence(storage),
    });
  } catch (error) {
    if (error.code !== 'auth/already-initialized') throw error;
    return sdk.getAuth(app);
  }
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { createAuth } from '../services/authInstance.js';

function fakeSdk(overrides = {}) {
  return {
    getAuth: () => 'default-auth',
    initializeAuth: (_app, options) => ({ options }),
    getReactNativePersistence: (storage) => ({ storage }),
    ...overrides,
  };
}

test('web uses getAuth and never needs React Native persistence', () => {
  const sdk = fakeSdk({ getReactNativePersistence: undefined });
  assert.equal(createAuth({ platform: 'web', app: {}, sdk }), 'default-auth');
});

for (const platform of ['android', 'ios']) {
  test(`${platform} persists the session in the given storage`, () => {
    const auth = createAuth({ platform, app: {}, sdk: fakeSdk(), storage: 'async-storage' });
    assert.deepEqual(auth.options.persistence, { storage: 'async-storage' });
  });
}

test('native reuses an existing instance and rethrows other errors', () => {
  const failWith = (code) => fakeSdk({
    initializeAuth: () => {
      throw Object.assign(new Error(code), { code });
    },
  });
  assert.equal(
    createAuth({ platform: 'android', app: {}, sdk: failWith('auth/already-initialized') }),
    'default-auth',
  );
  assert.throws(() => createAuth({ platform: 'android', app: {}, sdk: failWith('auth/invalid-api-key') }));
});

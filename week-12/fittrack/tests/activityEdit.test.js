import test from 'node:test';
import assert from 'node:assert/strict';
import { buildActivityUpdate } from '../utils/activityEdit.js';

const walk = {
  type: 'walk',
  steps: 1000,
  stepSource: 'sensor',
  distance: 0.7,
  distanceSource: 'step_estimate',
};

test('editing recalculates derived values from the new steps and duration', () => {
  assert.deepEqual(
    buildActivityUpdate(walk, { stepsText: '3000', minutesText: '30', distanceText: '' }),
    {
      changes: {
        steps: 3000,
        stepSource: 'manual',
        duration: 1800,
        distance: 2.1,
        calories: 120,
        speed: 4.2,
      },
    },
  );
});

test('editing keeps a GPS distance and accepts a decimal comma', () => {
  const ride = { type: 'cycle', steps: 0, distance: 5, distanceSource: 'gps' };
  const { changes } = buildActivityUpdate(ride, {
    stepsText: '',
    minutesText: '22,5',
    distanceText: '99',
  });
  assert.equal(changes.distance, 5);
  assert.equal(changes.duration, 1350);
  assert.equal(changes.stepSource, 'none');
});

test('editing returns a validation error instead of changes', () => {
  const result = buildActivityUpdate(walk, { stepsText: '10', minutesText: '0', distanceText: '' });
  assert.equal(result.changes, undefined);
  assert.match(result.error, /Süre/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSpeed,
  distanceFromSteps,
  formatDuration,
  getConsecutiveActivityDays,
  getEligibleBadges,
  haversineDistance,
  localDate,
  sumActivities,
} from '../utils/calculations.js';
import { validateActivity, validateProfile } from '../utils/validation.js';

test('localDate formats a local calendar date without timezone conversion', () => {
  assert.equal(localDate(new Date(2026, 11, 8, 23, 30)), '2026-12-08');
});

test('duration formatting clamps negative and invalid values', () => {
  assert.equal(formatDuration(3661), '01:01:01');
  assert.equal(formatDuration(-5), '00:00:00');
  assert.equal(formatDuration(NaN), '00:00:00');
});

test('step distance, speed, and Haversine distance use expected units', () => {
  assert.equal(distanceFromSteps(3000), 2.1);
  assert.equal(calculateSpeed(2.1, 1800), 4.2);
  assert.ok(Math.abs(haversineDistance(
    { latitude: 0, longitude: 0 },
    { latitude: 0, longitude: 1 },
  ) - 111195) < 100);
});

test('activity totals and consecutive dates are aggregated once per day', () => {
  const activities = [
    { date: '2026-12-07', steps: 1000, duration: 60, distance: 0.7, calories: 4 },
    { date: '2026-12-07', steps: 1200, duration: 90, distance: 0.8, calories: 6 },
    { date: '2026-12-08', steps: 2000, duration: 120, distance: 1.4, calories: 8 },
  ];
  assert.deepEqual(sumActivities(activities), {
    steps: 4200,
    duration: 270,
    distance: 2.9,
    calories: 18,
  });
  assert.equal(getConsecutiveActivityDays(activities), 2);
});

test('badge eligibility uses saved goals and activity thresholds', () => {
  const activities = [
    { date: '2026-12-08', steps: 8000, goalAtSave: 8000, distance: 5, type: 'walk' },
  ];
  assert.deepEqual(
    getEligibleBadges(activities).map((badge) => badge.id),
    ['first_activity', 'daily_goal', 'distance_5km'],
  );
});

test('activity and profile validation rejects invalid values', () => {
  assert.equal(validateActivity({
    type: 'cycle',
    steps: 0,
    duration: 120,
    distance: 0,
  }), 'Bisiklet aktivitesi için mesafe gir.');
  assert.equal(validateActivity({
    type: 'walk',
    steps: 1.5,
    duration: 120,
    distance: 1,
  }), '0 ile 200.000 arasında tam sayı adım gir.');
  assert.equal(validateProfile({
    name: 'Aylin',
    dailyGoal: 8000,
    hour: 18,
    minute: 0,
  }), null);
});

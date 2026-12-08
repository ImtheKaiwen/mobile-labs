import { BADGES } from '../constants/badges.js';

export function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDuration(seconds) {
  const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const remainder = safeSeconds % 60;
  return [hours, minutes, remainder]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}

export function formatNumber(value, digits = 0) {
  const number = Number(value);
  if (!Number.isFinite(number)) return '0';
  return number.toLocaleString('tr-TR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function distanceFromSteps(steps) {
  return (Math.max(0, Number(steps) || 0) * 0.7) / 1000;
}

export function calculateSpeed(distanceKm, seconds) {
  const duration = Number(seconds);
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  return (Math.max(0, Number(distanceKm) || 0) * 3600) / duration;
}

export function estimateCalories(type, seconds) {
  const caloriesPerMinute = { walk: 4, run: 9, cycle: 6 };
  const rate = caloriesPerMinute[type] ?? caloriesPerMinute.walk;
  return Math.round((Math.max(0, Number(seconds) || 0) / 60) * rate);
}

export function haversineDistance(a, b) {
  const radius = 6371000;
  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const latitudeDelta = toRadians(b.latitude - a.latitude);
  const longitudeDelta = toRadians(b.longitude - a.longitude);
  const firstLatitude = toRadians(a.latitude);
  const secondLatitude = toRadians(b.latitude);
  const intermediate =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * radius * Math.asin(Math.sqrt(Math.min(1, Math.max(0, intermediate))));
}

export function sumActivities(activities) {
  return activities.reduce(
    (total, activity) => ({
      steps: total.steps + (Number(activity.steps) || 0),
      duration: total.duration + (Number(activity.duration) || 0),
      distance: total.distance + (Number(activity.distance) || 0),
      calories: total.calories + (Number(activity.calories) || 0),
    }),
    { steps: 0, duration: 0, distance: 0, calories: 0 },
  );
}

export function getConsecutiveActivityDays(activities) {
  const uniqueDates = [...new Set(activities.map((activity) => activity.date))]
    .filter(Boolean)
    .sort();
  let longest = 0;
  let current = 0;
  let previousDate = null;

  for (const date of uniqueDates) {
    if (!previousDate) {
      current = 1;
    } else {
      const [year, month, day] = previousDate.split('-').map(Number);
      const nextDate = new Date(year, month - 1, day + 1);
      current = localDate(nextDate) === date ? current + 1 : 1;
    }
    longest = Math.max(longest, current);
    previousDate = date;
  }
  return longest;
}

export function getEligibleBadges(activities) {
  const totalDistance = sumActivities(activities).distance;
  const days = new Map();
  for (const activity of activities) {
    const goal = days.get(activity.date) ?? {
      steps: 0,
      goal: Number(activity.goalAtSave) || 8000,
    };
    goal.steps += Number(activity.steps) || 0;
    days.set(activity.date, goal);
  }
  const goalReached = [...days.values()].some((day) => day.steps >= day.goal);
  const streak = getConsecutiveActivityDays(activities);
  const conditions = {
    first_activity: activities.length > 0,
    daily_goal: goalReached,
    distance_5km: totalDistance >= 5,
    streak_3: streak >= 3,
    streak_7: streak >= 7,
    marathon: totalDistance >= 42.195,
  };
  return BADGES.filter((badge) => conditions[badge.id]);
}

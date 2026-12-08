import {
  calculateSpeed,
  distanceFromSteps,
  estimateCalories,
} from './calculations.js';
import { parseLocalizedNumber, validateActivity } from './validation.js';

// Turns the history edit form into either a validation error or the fields to save.
export function buildActivityUpdate(activity, { stepsText, minutesText, distanceText }) {
  const steps = activity.type === 'cycle' ? 0 : parseLocalizedNumber(stepsText);
  const duration = Math.round(parseLocalizedNumber(minutesText) * 60);
  const distance = activity.distanceSource === 'gps'
    ? Number(activity.distance) || 0
    : activity.distanceSource === 'step_estimate'
      ? distanceFromSteps(steps)
      : parseLocalizedNumber(distanceText);
  const error = validateActivity({ type: activity.type, steps, duration, distance });
  if (error) return { error };

  return {
    changes: {
      steps,
      stepSource: activity.type === 'cycle'
        ? 'none'
        : steps !== Number(activity.steps || 0)
          ? 'manual'
          : activity.stepSource || 'manual',
      duration,
      distance: Number(distance.toFixed(3)),
      calories: estimateCalories(activity.type, duration),
      speed: Number(calculateSpeed(distance, duration).toFixed(2)),
    },
  };
}

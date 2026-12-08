import {
  DISTANCE_LIMIT_KM,
  DURATION_LIMIT_SECONDS,
  STEP_LIMIT,
} from '../constants/activityTypes.js';

export function parseLocalizedNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') return NaN;
  return Number(value.trim().replace(',', '.'));
}

export function validateActivity({ type, steps, duration, distance }) {
  if (!Number.isInteger(steps) || steps < 0 || steps > STEP_LIMIT) {
    return '0 ile 200.000 arasında tam sayı adım gir.';
  }
  if (!Number.isFinite(duration) || duration <= 0 || duration > DURATION_LIMIT_SECONDS) {
    return 'Süre 1 saniye ile 24 saat arasında olmalı.';
  }
  if (!Number.isFinite(distance) || distance < 0 || distance > DISTANCE_LIMIT_KM) {
    return '0 ile 1.000 km arasında geçerli bir mesafe gir.';
  }
  if (type === 'cycle' && distance <= 0) {
    return 'Bisiklet aktivitesi için mesafe gir.';
  }
  return null;
}

export function validateProfile({ name, dailyGoal, hour, minute }) {
  if (!name.trim()) return 'Ad alanını doldur.';
  if (!Number.isInteger(dailyGoal) || dailyGoal < 1 || dailyGoal > 100000) {
    return 'Günlük hedef 1 ile 100.000 arasında olmalı.';
  }
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
    return 'Saat 0 ile 23 arasında olmalı.';
  }
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
    return 'Dakika 0 ile 59 arasında olmalı.';
  }
  return null;
}

export function validateCredentials({ email, password }) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return 'Geçerli bir e-posta adresi gir.';
  }
  if (password.length < 6) return 'Şifre en az 6 karakter olmalı.';
  return null;
}

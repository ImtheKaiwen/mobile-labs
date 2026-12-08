import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

function requireDatabase() {
  if (!db) throw new Error('Firebase yapılandırması bulunamadı.');
  return db;
}

function profileReference(uid) {
  return doc(requireDatabase(), 'users', uid);
}

function activityCollection(uid) {
  return collection(requireDatabase(), 'users', uid, 'activities');
}

function badgeCollection(uid) {
  return collection(requireDatabase(), 'users', uid, 'achievements');
}

function mapDocuments(snapshot) {
  return snapshot.docs.map((item) => ({ ...item.data(), id: item.id }));
}

export function subscribeToActivities(uid, onData, onError) {
  const activityQuery = query(activityCollection(uid), orderBy('createdAt', 'desc'));
  return onSnapshot(activityQuery, (snapshot) => onData(mapDocuments(snapshot)), onError);
}

export function subscribeToProfile(uid, onData, onError) {
  return onSnapshot(
    profileReference(uid),
    (snapshot) => onData(snapshot.exists() ? snapshot.data() : null),
    onError,
  );
}

export function subscribeToBadges(uid, onData, onError) {
  return onSnapshot(badgeCollection(uid), (snapshot) => onData(mapDocuments(snapshot)), onError);
}

export async function getProfile(uid) {
  const snapshot = await getDoc(profileReference(uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function getActivities(uid) {
  const snapshot = await getDocs(activityCollection(uid));
  return mapDocuments(snapshot);
}

export async function saveProfile(uid, profile) {
  return setDoc(profileReference(uid), profile, { merge: true });
}

export async function createProfile(uid, profile) {
  return setDoc(profileReference(uid), {
    ...profile,
    createdAt: serverTimestamp(),
  }, { merge: true });
}

export async function createActivity(uid, activity) {
  return addDoc(activityCollection(uid), {
    ...activity,
    createdAt: serverTimestamp(),
  });
}

export async function updateActivity(uid, activityId, changes) {
  return updateDoc(
    doc(requireDatabase(), 'users', uid, 'activities', activityId),
    changes,
  );
}

export async function deleteActivity(uid, activityId) {
  return deleteDoc(doc(requireDatabase(), 'users', uid, 'activities', activityId));
}

export async function createBadgeOnce(uid, badge) {
  const reference = doc(requireDatabase(), 'users', uid, 'achievements', badge.id);
  return runTransaction(requireDatabase(), async (transaction) => {
    const existing = await transaction.get(reference);
    if (existing.exists()) return false;
    transaction.set(reference, {
      name: badge.name,
      earnedAt: serverTimestamp(),
    });
    return true;
  });
}

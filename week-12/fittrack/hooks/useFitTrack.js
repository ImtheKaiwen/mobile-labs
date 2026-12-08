import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  subscribeToActivities,
  subscribeToBadges,
  subscribeToProfile,
} from '../services/firestoreService';

const EMPTY_LIST = [];

function useLiveData(subscribe, initialValue) {
  const { user } = useAuth();
  const uid = user?.uid;
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(Boolean(uid));
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setData(initialValue);
    setError(null);
    if (!uid) {
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    const unsubscribe = subscribe(
      uid,
      (nextValue) => {
        if (!active) return;
        setData(nextValue);
        setLoading(false);
        setError(null);
      },
      (subscriptionError) => {
        if (!active) return;
        setLoading(false);
        setError(subscriptionError.message || 'Veriler yüklenemedi.');
      },
    );
    return () => {
      active = false;
      unsubscribe();
    };
  }, [uid, subscribe, initialValue]);

  return { data, loading, error };
}

export function useActivities() {
  return useLiveData(subscribeToActivities, EMPTY_LIST);
}

export function useProfile() {
  return useLiveData(subscribeToProfile, null);
}

export function useBadges() {
  return useLiveData(subscribeToBadges, EMPTY_LIST);
}

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseConfigured } from '../services/firebase';
import { getProfile } from '../services/firestoreService';
import { cancelReminder, scheduleReminder } from '../services/notificationService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return undefined;
    }

    return onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
        setError(null);
        if (currentUser) {
          synchronizeReminder(currentUser.uid).catch(() => {
            setError('Hatırlatma ayarları eşitlenemedi. Profil ayarlarını kontrol et.');
          });
        }
      },
      (authError) => {
        setError(authError.message || 'Oturum bilgileri alınamadı.');
        setLoading(false);
      },
    );
  }, []);

  async function synchronizeReminder(uid) {
    const profile = await getProfile(uid);
    if (profile?.reminderEnabled) {
      const scheduled = await scheduleReminder(
        uid,
        Number(profile.reminderHour) || 18,
        Number(profile.reminderMinute) || 0,
      );
      if (!scheduled) {
        throw new Error('Notification permission is unavailable.');
      }
    } else {
      await cancelReminder(uid);
    }
  }

  const value = useMemo(
    () => ({ user, loading, error, firebaseConfigured }),
    [user, loading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider.');
  return context;
}

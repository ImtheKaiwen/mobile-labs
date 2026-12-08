import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'nativewind';

const STORAGE_KEY = 'fittrack.theme.preference';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [preference, setPreference] = useState('system');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    async function restorePreference() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active) return;
        const next = ['system', 'light', 'dark'].includes(saved) ? saved : 'system';
        setPreference(next);
        setColorScheme(next);
      } catch (_storageError) {
        if (active) setError('Tema tercihi yüklenemedi; sistem teması kullanılıyor.');
      } finally {
        if (active) setReady(true);
      }
    }
    restorePreference();
    return () => {
      active = false;
    };
  }, [setColorScheme]);

  const changePreference = useCallback(async (next) => {
    if (!['system', 'light', 'dark'].includes(next)) {
      throw new Error('Geçersiz tema tercihi.');
    }
    try {
      await AsyncStorage.setItem(STORAGE_KEY, next);
      setPreference(next);
      setColorScheme(next);
      setError(null);
    } catch (storageError) {
      setError('Tema tercihi kaydedilemedi. Yeniden dene.');
      throw storageError;
    }
  }, [setColorScheme]);

  const value = useMemo(
    () => ({
      preference,
      resolvedScheme: colorScheme === 'dark' ? 'dark' : 'light',
      ready,
      error,
      changePreference,
    }),
    [preference, colorScheme, ready, error, changePreference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemePreference() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemePreference must be used within ThemeProvider.');
  }
  return context;
}

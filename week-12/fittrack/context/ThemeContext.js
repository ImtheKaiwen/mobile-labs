import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme as useSystemColorScheme } from 'react-native';
import { colorScheme as nativeWindScheme, useColorScheme } from 'nativewind';

const STORAGE_KEY = 'fittrack.theme.preference';
const ThemeContext = createContext(null);
// The setter returned by useColorScheme() changes on every render, which would
// re-run the effects below, so use NativeWind's stable one.
const setColorScheme = (scheme) => nativeWindScheme.set(scheme);

export function ThemeProvider({ children }) {
  const { colorScheme } = useColorScheme();
  const [preference, setPreference] = useState('system');
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const systemScheme = useSystemColorScheme();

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
  }, []);

  // On web, NativeWind's "system" mode does not add the class that global.css
  // relies on, so resolve it to an explicit light or dark value there.
  useEffect(() => {
    if (Platform.OS !== 'web' || !ready) return;
    setColorScheme(preference === 'system' ? systemScheme ?? 'light' : preference);
  }, [ready, preference, systemScheme]);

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
  }, []);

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

import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { getReports } from './storage';
import { notify } from './dialog';

// Re-reads the stored reports every time the screen gets focus again.
export function useReports() {
  const [reports, setReports] = useState([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getReports()
        .then((data) => active && setReports(data))
        .catch(() => active && notify('Kayıtlar okunamadı.'));
      return () => {
        active = false;
      };
    }, []),
  );

  return reports;
}

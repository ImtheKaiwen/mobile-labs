import { Stack } from 'expo-router';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Akıllı Kampüs' }} />
      <Stack.Screen name="new-report" options={{ title: 'Yeni Bildirim' }} />
      <Stack.Screen name="reports" options={{ title: 'Bildirimlerim' }} />
      <Stack.Screen name="report/[id]" options={{ title: 'Bildirim Detayı' }} />
    </Stack>
  );
}

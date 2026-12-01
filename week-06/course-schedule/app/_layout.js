import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: '#f5f3ff' } }}>
      <Stack.Screen name="index" options={{ title: 'Ders Programı' }} />
      <Stack.Screen name="course/[id]" options={{ title: 'Ders Detayı' }} />
    </Stack>
  );
}

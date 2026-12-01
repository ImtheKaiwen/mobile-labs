import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerStyle: { backgroundColor: '#e0f2fe' } }}>
      <Stack.Screen name="index" options={{ title: 'Ana Sayfa' }} />
      <Stack.Screen name="about" options={{ title: 'Hakkında' }} />
      <Stack.Screen name="contact" options={{ title: 'İletişim' }} />
    </Stack>
  );
}

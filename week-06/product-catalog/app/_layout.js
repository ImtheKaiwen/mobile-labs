import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: '#fafaf9' } }}>
      <Stack.Screen name="index" options={{ title: 'Teknoloji Mağazası' }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Ürün Detayı' }} />
    </Stack>
  );
}

import { Stack } from 'expo-router';
import { TicketProvider } from '../context/TicketContext';

export default function RootLayout() {
  return (
    <TicketProvider>
      <Stack screenOptions={{ contentStyle: { backgroundColor: '#f1f5f9' } }}>
        <Stack.Screen name="index" options={{ title: 'Arıza Takip' }} />
        <Stack.Screen name="tickets" options={{ title: 'Arıza Listesi' }} />
        <Stack.Screen name="ticket/[id]" options={{ title: 'Arıza Detayı' }} />
        <Stack.Screen name="new" options={{ title: 'Yeni Arıza' }} />
      </Stack>
    </TicketProvider>
  );
}

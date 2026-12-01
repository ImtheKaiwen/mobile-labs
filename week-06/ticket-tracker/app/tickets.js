import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import TicketCard from '../components/TicketCard';
import { useTickets } from '../context/TicketContext';

export default function TicketListScreen() {
  const router = useRouter();
  const { tickets } = useTickets();

  return (
    <FlatList
      data={tickets}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16, gap: 10 }}
      renderItem={({ item }) => <TicketCard ticket={item} onPress={() => router.push(`/ticket/${item.id}`)} />}
    />
  );
}

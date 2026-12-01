import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import StatusBadge from '../../components/StatusBadge';
import { useTickets } from '../../context/TicketContext';

export default function TicketDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { tickets } = useTickets();
  const ticket = tickets.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      {ticket ? (
        <View style={styles.card}>
          <Text style={styles.number}>Arıza #{ticket.id}</Text>
          <Text style={styles.title}>{ticket.title}</Text>
          <Text>Konum: {ticket.location}</Text>
          <StatusBadge status={ticket.status} />
        </View>
      ) : (
        <Text style={styles.warning}>#{id} numaralı arıza bulunamadı.</Text>
      )}
      <Pressable style={styles.button} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
        <Text style={styles.buttonText}>Geri Dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 14 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 18, gap: 8 },
  number: { color: '#64748b', fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '800', color: '#0f172a' },
  warning: { fontSize: 16, color: '#b91c1c', textAlign: 'center', marginTop: 30 },
  button: { backgroundColor: '#0f172a', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

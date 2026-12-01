import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTickets } from '../context/TicketContext';

export default function HomeScreen() {
  const router = useRouter();
  const { tickets } = useTickets();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Teknik Destek</Text>
      <Text style={styles.subtitle}>{tickets.length} kayıtlı arıza</Text>
      <Pressable style={styles.button} onPress={() => router.push('/tickets')}>
        <Text style={styles.buttonText}>Arıza Listesi</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => router.push('/new')}>
        <Text style={styles.buttonText}>Yeni Arıza</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: '#0f172a' },
  subtitle: { textAlign: 'center', color: '#64748b', marginBottom: 12 },
  button: { backgroundColor: '#1d4ed8', borderRadius: 10, padding: 15, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

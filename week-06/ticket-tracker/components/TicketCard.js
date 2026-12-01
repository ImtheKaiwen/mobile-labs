import { Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';

export default function TicketCard({ ticket, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.info}>
        <Text style={styles.title}>{ticket.title}</Text>
        <Text style={styles.location}>{ticket.location}</Text>
      </View>
      <StatusBadge status={ticket.status} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 16, gap: 10 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  location: { color: '#64748b', marginTop: 2 },
});

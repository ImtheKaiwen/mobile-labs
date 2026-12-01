import { Pressable, StyleSheet, Text } from 'react-native';
import { STATUS_COLORS } from '../constants';

export default function TicketItem({ ticket, onPress, onLongPress }) {
  return (
    <Pressable style={[styles.card, { borderLeftColor: STATUS_COLORS[ticket.status] }]} onPress={onPress} onLongPress={onLongPress}>
      <Text style={styles.title}>{ticket.title}</Text>
      <Text style={styles.meta}>{ticket.category}</Text>
      <Text style={{ color: STATUS_COLORS[ticket.status], fontWeight: '700' }}>{ticket.status}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 10, borderLeftWidth: 5, padding: 12, gap: 2 },
  title: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  meta: { color: '#64748b', fontSize: 13 },
});

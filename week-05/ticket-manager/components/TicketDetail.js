import { Pressable, StyleSheet, Text, View } from 'react-native';
import Chips from './Chips';
import { STATUSES } from '../constants';

export default function TicketDetail({ ticket, onStatusChange, onClose }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.label}>TALEP DETAYI #{ticket.id}</Text>
        <Pressable onPress={onClose}>
          <Text style={styles.close}>Kapat</Text>
        </Pressable>
      </View>
      <Text style={styles.title}>{ticket.title}</Text>
      <Text>{ticket.description}</Text>
      <Text style={styles.meta}>Kategori: {ticket.category} · Durum: {ticket.status}</Text>
      <Chips options={STATUSES} selected={ticket.status} onSelect={onStatusChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#eff6ff', borderRadius: 12, borderWidth: 1, borderColor: '#bfdbfe', padding: 14, gap: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 12, fontWeight: '700', color: '#1d4ed8' },
  close: { color: '#1d4ed8', fontWeight: '700' },
  title: { fontSize: 17, fontWeight: '800', color: '#0f172a' },
  meta: { color: '#475569', fontSize: 13 },
});

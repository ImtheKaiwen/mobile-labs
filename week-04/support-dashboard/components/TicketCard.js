import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { CATEGORY_ICONS, PRIORITY_COLORS, STATUS_COLORS } from '../data';

const ACTION_LABELS = { Açık: 'İşleme Al', İşlemde: 'Tamamla' };

export default function TicketCard({ ticket, expanded, onToggle, onAdvance }) {
  return (
    <View style={[styles.card, { borderLeftColor: STATUS_COLORS[ticket.status] }]}>
      <Pressable onPress={onToggle} style={styles.body}>
        <View style={styles.row}>
          <Ionicons name={CATEGORY_ICONS[ticket.category]} size={20} color="#1d4ed8" />
          <Text style={styles.title}>{ticket.title}</Text>
          <Text style={[styles.priority, { color: PRIORITY_COLORS[ticket.priority] }]}>{ticket.priority}</Text>
        </View>
        <Text style={styles.meta}>{ticket.category} · {ticket.unit}</Text>

        {expanded && (
          <View style={styles.details}>
            <Text>Talep No: {ticket.id}</Text>
            <Text>Başlık: {ticket.title}</Text>
            <Text>Kategori: {ticket.category}</Text>
            <Text>Birim: {ticket.unit}</Text>
            <Text>Öncelik: {ticket.priority}</Text>
            <Text>Durum: {ticket.status}</Text>
          </View>
        )}
      </Pressable>

      <View style={[styles.row, styles.footer]}>
        <Text style={[styles.status, { color: STATUS_COLORS[ticket.status] }]}>● {ticket.status}</Text>
        {ACTION_LABELS[ticket.status] && (
          <Pressable style={styles.action} onPress={onAdvance}>
            <Text style={styles.actionText}>{ACTION_LABELS[ticket.status]}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, borderLeftWidth: 5, padding: 14, gap: 6 },
  body: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: 15, fontWeight: '700', color: '#0f172a' },
  priority: { fontSize: 12, fontWeight: '800' },
  meta: { fontSize: 13, color: '#64748b' },
  details: { backgroundColor: '#f8fafc', borderRadius: 8, padding: 10, gap: 2 },
  footer: { justifyContent: 'space-between' },
  status: { fontWeight: '700', fontSize: 13 },
  action: { backgroundColor: '#1d4ed8', paddingVertical: 7, paddingHorizontal: 14, borderRadius: 8 },
  actionText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});

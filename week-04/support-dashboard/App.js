import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import SummaryCard from './components/SummaryCard';
import TicketCard from './components/TicketCard';
import { initialTickets, PRIORITY_ORDER } from './data';

const STATUS_FILTERS = ['Tümü', 'Açık', 'İşlemde', 'Tamamlandı'];
const PRIORITY_FILTERS = ['Tümü', 'Yüksek', 'Orta', 'Düşük'];
const NEXT_STATUS = { Açık: 'İşlemde', İşlemde: 'Tamamlandı' };

function Dashboard() {
  const { width } = useWindowDimensions();
  const [tickets, setTickets] = useState(initialTickets);
  const [status, setStatus] = useState('Tümü');
  const [priority, setPriority] = useState('Tümü');
  const [expandedId, setExpandedId] = useState(null);

  const count = (value) => tickets.filter((ticket) => ticket.status === value).length;

  // filter() returns a copy, so sorting it never mutates the state array.
  const visible = tickets
    .filter((ticket) => status === 'Tümü' || ticket.status === status)
    .filter((ticket) => priority === 'Tümü' || ticket.priority === priority)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  const advance = (id) =>
    setTickets((previous) =>
      previous.map((ticket) => (ticket.id === id ? { ...ticket, status: NEXT_STATUS[ticket.status] } : ticket)),
    );

  const cardWidth = width >= 700 ? '23%' : '47%';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.headerLabel}>BİLGİ İŞLEM DAİRE BAŞKANLIĞI</Text>
        <Text style={styles.title}>Teknik Destek Paneli</Text>
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <View style={styles.summaryRow}>
              <SummaryCard width={cardWidth} icon="albums-outline" label="Toplam" value={tickets.length} color="#1d4ed8" />
              <SummaryCard width={cardWidth} icon="alert-circle-outline" label="Açık" value={count('Açık')} color="#dc2626" />
              <SummaryCard width={cardWidth} icon="time-outline" label="İşlemde" value={count('İşlemde')} color="#d97706" />
              <SummaryCard width={cardWidth} icon="checkmark-circle-outline" label="Tamamlanan" value={count('Tamamlandı')} color="#16a34a" />
            </View>
            <FilterRow label="Durum" options={STATUS_FILTERS} selected={status} onSelect={setStatus} />
            <FilterRow label="Öncelik" options={PRIORITY_FILTERS} selected={priority} onSelect={setPriority} />
            <Text style={styles.count}>{visible.length} kayıt listeleniyor</Text>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Bu filtreye uygun talep yok.</Text>}
        renderItem={({ item }) => (
          <TicketCard
            ticket={item}
            expanded={expandedId === item.id}
            onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
            onAdvance={() => advance(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

function FilterRow({ label, options, selected, onSelect }) {
  return (
    <View style={styles.filterRow}>
      <Text style={styles.filterLabel}>{label}</Text>
      {options.map((option) => (
        <Pressable key={option} onPress={() => onSelect(option)} style={[styles.filter, selected === option && styles.filterSelected]}>
          <Text style={[styles.filterText, selected === option && styles.filterTextSelected]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Dashboard />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: { padding: 20, backgroundColor: '#dbeafe' },
  headerLabel: { fontSize: 12, fontWeight: 'bold', color: '#1d4ed8' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#0f172a', marginTop: 4 },
  list: { padding: 16, gap: 10 },
  listHeader: { gap: 10 },
  summaryRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
  filterLabel: { width: 52, fontSize: 12, fontWeight: '700', color: '#475569' },
  filter: { paddingVertical: 7, paddingHorizontal: 9, borderRadius: 999, backgroundColor: '#e2e8f0' },
  filterSelected: { backgroundColor: '#1d4ed8' },
  filterText: { fontSize: 12, color: '#334155', fontWeight: '600' },
  filterTextSelected: { color: '#fff' },
  count: { fontSize: 12, color: '#64748b' },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 30 },
});

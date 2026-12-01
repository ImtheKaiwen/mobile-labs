import { useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Chips from './components/Chips';
import TicketDetail from './components/TicketDetail';
import TicketForm from './components/TicketForm';
import TicketItem from './components/TicketItem';
import { confirm, notify } from './utils/dialog';
import { STATUS_FILTERS } from './constants';

function TicketManager() {
  const [tickets, setTickets] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('Tümü');
  const [search, setSearch] = useState('');
  const nextId = useRef(1);

  const addTicket = ({ title, description, category }) => {
    const ticket = { id: String(nextId.current++), title, description, category, status: 'Bekliyor' };
    setTickets((previous) => [ticket, ...previous]);
    notify('Kaydedildi', 'Arıza talebi listeye eklendi.');
  };

  const setStatus = (id, status) =>
    setTickets((previous) => previous.map((ticket) => (ticket.id === id ? { ...ticket, status } : ticket)));

  const askDelete = (ticket) =>
    confirm(
      'Talebi sil',
      `"${ticket.title}" silinsin mi?`,
      () => {
        setTickets((previous) => previous.filter((item) => item.id !== ticket.id));
        setSelectedId((current) => (current === ticket.id ? null : current));
        notify('Silindi', 'Talep listeden kaldırıldı.');
      },
      'Sil',
    );

  const query = search.trim().toLocaleLowerCase('tr-TR');
  const visible = tickets.filter(
    (ticket) =>
      (filter === 'Tümü' || ticket.status === filter) && ticket.title.toLocaleLowerCase('tr-TR').includes(query),
  );
  const selected = tickets.find((ticket) => ticket.id === selectedId);
  const completed = tickets.filter((ticket) => ticket.status === 'Tamamlandı').length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        // Passed as an element, not a component, so the inputs keep focus between renders.
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Akıllı Arıza Talep Yönetimi</Text>
            <TicketForm onSubmit={addTicket} />
            {selected && (
              <TicketDetail
                ticket={selected}
                onStatusChange={(status) => setStatus(selected.id, status)}
                onClose={() => setSelectedId(null)}
              />
            )}
            <Text style={styles.section}>
              Talepler ({tickets.length}) · Tamamlanan: {completed}
            </Text>
            <TextInput style={styles.search} placeholder="Başlıkta ara..." value={search} onChangeText={setSearch} />
            <Chips options={STATUS_FILTERS} selected={filter} onSelect={setFilter} />
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Gösterilecek talep yok.</Text>}
        renderItem={({ item }) => (
          <TicketItem ticket={item} onPress={() => setSelectedId(item.id)} onLongPress={() => askDelete(item)} />
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TicketManager />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 16, gap: 10 },
  header: { gap: 12 },
  title: { fontSize: 21, fontWeight: '800', color: '#0f172a' },
  section: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  search: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 10 },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 20 },
});

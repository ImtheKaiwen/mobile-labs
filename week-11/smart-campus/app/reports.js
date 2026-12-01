import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import Chips from '../components/Chips';
import { CATEGORIES, colors, STATUS_COLORS } from '../constants/theme';
import { useReports } from '../utils/useReports';

const FILTERS = ['Tümü', ...CATEGORIES];

export default function ReportsScreen() {
  const router = useRouter();
  const reports = useReports();
  const [filter, setFilter] = useState('Tümü');
  const [search, setSearch] = useState('');

  const query = search.trim().toLocaleLowerCase('tr-TR');
  const matches = (text) => text.toLocaleLowerCase('tr-TR').includes(query);
  const visible = reports.filter(
    (item) => (filter === 'Tümü' || item.category === filter) && (matches(item.title) || matches(item.description)),
  );

  return (
    <View style={styles.container}>
      <TextInput style={styles.search} value={search} onChangeText={setSearch} placeholder="Bildirim ara..." />
      <Chips options={FILTERS} selected={filter} onSelect={setFilter} />
      <Text style={styles.count}>{visible.length} bildirim bulundu.</Text>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Gösterilecek bildirim bulunamadı.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => router.push(`/report/${item.id}`)}>
            <Image source={{ uri: item.photo }} style={styles.thumbnail} />
            <View style={styles.body}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <Text numberOfLines={1}>{item.description}</Text>
              <Text style={styles.date}>{new Date(item.createdAt).toLocaleString('tr-TR')}</Text>
              <Text style={[styles.status, { color: STATUS_COLORS[item.status] }]}>● {item.status}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  search: { padding: 14, backgroundColor: colors.surface, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1' },
  count: { color: colors.muted },
  list: { gap: 12, paddingBottom: 30 },
  empty: { textAlign: 'center', marginTop: 60, color: colors.muted },
  card: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 12, overflow: 'hidden' },
  thumbnail: { width: 100 },
  body: { flex: 1, padding: 12, gap: 3 },
  title: { fontSize: 17, fontWeight: 'bold' },
  category: { color: colors.primary, fontWeight: 'bold' },
  date: { fontSize: 12, color: colors.muted },
  status: { fontWeight: 'bold' },
});

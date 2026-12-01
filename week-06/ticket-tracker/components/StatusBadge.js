import { StyleSheet, Text, View } from 'react-native';

const COLORS = { Bekliyor: '#ea580c', İşlemde: '#2563eb', Çözüldü: '#16a34a' };

export default function StatusBadge({ status }) {
  return (
    <View style={[styles.badge, { backgroundColor: COLORS[status] }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999 },
  text: { color: '#fff', fontSize: 12, fontWeight: '700' },
});

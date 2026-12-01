import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function SummaryCard({ icon, label, value, color, width }) {
  return (
    <View style={[styles.card, { width }]}>
      <View style={styles.row}>
        <Ionicons name={icon} size={22} color={color} />
        <Text style={[styles.value, { color }]}>{value}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  value: { fontSize: 24, fontWeight: '800' },
  label: { fontSize: 12, color: '#475569' },
});

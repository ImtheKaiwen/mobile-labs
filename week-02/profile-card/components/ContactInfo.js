import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ContactInfo({ email, phone, city }) {
  const rows = [
    { icon: 'mail-outline', value: email },
    { icon: 'call-outline', value: phone },
    { icon: 'location-outline', value: city },
  ];

  return (
    <View style={styles.box}>
      {rows.map((row) => (
        <View key={row.icon} style={styles.row}>
          <Ionicons name={row.icon} size={18} color="#0f766e" />
          <Text style={styles.text}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: '100%', padding: 16, marginTop: 20, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { fontSize: 14, color: '#334155' },
});

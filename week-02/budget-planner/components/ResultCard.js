import { StyleSheet, Text, View } from 'react-native';

const money = (value) => `${value.toLocaleString('tr-TR', { maximumFractionDigits: 2 })} TL`;

export default function ResultCard({ result }) {
  const { total, remaining, ratio, savingsRate, highest, breakdown, status } = result;

  return (
    <View style={[styles.card, { borderColor: status.color }]}>
      <Row label="Toplam Gider" value={money(total)} />
      <Row label={remaining < 0 ? 'Bütçe Açığı' : 'Kalan Bütçe'} value={money(Math.abs(remaining))} />
      <Row label="Kullanılan Bütçe" value={`%${ratio.toFixed(1)}`} />
      <Row label="Tasarruf Oranı" value={`%${savingsRate.toFixed(1)}`} />
      {highest && <Row label="En Yüksek Gider" value={highest.label} />}
      <Text style={[styles.status, { color: status.color }]}>{status.message}</Text>

      {breakdown.map((item) => (
        <View key={item.label} style={styles.barRow}>
          <Text style={styles.barLabel}>{`${item.label} · %${item.share.toFixed(0)}`}</Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${item.share}%`, backgroundColor: status.color }]} />
          </View>
        </View>
      ))}
    </View>
  );
}

function Row({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 2, padding: 16, gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: '#475569' },
  value: { color: '#0f172a', fontWeight: '700' },
  status: { fontWeight: '700', textAlign: 'center', marginVertical: 6 },
  barRow: { gap: 3 },
  barLabel: { fontSize: 12, color: '#475569' },
  track: { height: 6, backgroundColor: '#e2e8f0', borderRadius: 3 },
  fill: { height: 6, borderRadius: 3 },
});

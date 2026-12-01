import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AppButton from '../components/AppButton';
import { colors, STATUSES } from '../constants/theme';
import { useReports } from '../utils/useReports';

const STEPS = ['Kampüsteki sorunu fotoğrafla.', 'Sorunun açıklamasını yaz.', 'Cihazın konumunu al.', 'Bildirimini kaydet.'];

export default function HomeScreen() {
  const router = useRouter();
  const reports = useReports();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.title}>Akıllı Kampüs</Text>
        <Text style={styles.subtitle}>Daha iyi bir kampüs için sorunları bildir.</Text>
      </View>

      <View style={styles.stats}>
        <Stat label="Toplam" value={reports.length} />
        {STATUSES.map((status) => (
          <Stat key={status} label={status} value={reports.filter((item) => item.status === status).length} />
        ))}
      </View>

      <AppButton title="Yeni Bildirim Oluştur" onPress={() => router.push('/new-report')} />
      <AppButton title="Bildirimlerim" color={colors.secondary} onPress={() => router.push('/reports')} />

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Nasıl kullanılır?</Text>
        {STEPS.map((step, index) => (
          <Text key={step}>{index + 1}. {step}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 15, paddingBottom: 40 },
  banner: { backgroundColor: colors.primary, padding: 25, borderRadius: 18 },
  title: { fontSize: 30, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { color: '#DDEFEA', marginTop: 8, fontSize: 15 },
  stats: { flexDirection: 'row', gap: 8 },
  stat: { flex: 1, paddingVertical: 14, backgroundColor: colors.surface, borderRadius: 12, alignItems: 'center' },
  statValue: { fontSize: 26, fontWeight: 'bold', color: colors.primary },
  statLabel: { fontSize: 11, color: colors.muted },
  info: { padding: 20, gap: 8, backgroundColor: colors.surface, borderRadius: 12 },
  infoTitle: { fontSize: 18, fontWeight: 'bold' },
});

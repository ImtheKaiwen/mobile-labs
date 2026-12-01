import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import AppButton from '../../components/AppButton';
import Chips from '../../components/Chips';
import ReportMap from '../../components/ReportMap';
import { colors, STATUS_COLORS, STATUSES } from '../../constants/theme';
import { confirmDelete, notify } from '../../utils/dialog';
import { deleteReport, getReport, updateReportStatus } from '../../utils/storage';

const mapsUrl = ({ latitude, longitude }) => `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

export default function ReportDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getReport(id)
      .then((data) => active && setReport(data))
      .catch(() => active && notify('Bildirim okunamadı.'))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  async function changeStatus(status) {
    try {
      await updateReportStatus(id, status);
      setReport((previous) => ({ ...previous, status }));
    } catch {
      notify('Hata', 'Durum güncellenemedi.');
    }
  }

  async function share() {
    const message = [
      report.title,
      `Kategori: ${report.category}`,
      report.description,
      `Tarih: ${new Date(report.createdAt).toLocaleString('tr-TR')}`,
      mapsUrl(report.location),
    ].join('\n');
    try {
      await Share.share({ message });
    } catch {
      notify('Hata', 'Paylaşım yapılamadı.');
    }
  }

  const openMaps = () => Linking.openURL(mapsUrl(report.location)).catch(() => notify('Hata', 'Harita açılamadı.'));

  const remove = () =>
    confirmDelete('Bildirimi Sil', 'Bu bildirimi silmek istediğinize emin misiniz?', async () => {
      try {
        await deleteReport(id);
        if (router.canGoBack()) router.back();
        else router.replace('/reports');
      } catch {
        notify('Hata', 'Bildirim silinemedi.');
      }
    });

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={styles.center} />;
  if (!report) return <Text style={styles.center}>Bildirim bulunamadı.</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: report.photo }} style={styles.photo} />

      <View style={styles.card}>
        <Text style={styles.title}>{report.title}</Text>
        <Text style={styles.category}>{report.category}</Text>
        <Text style={styles.description}>{report.description}</Text>
        <Text>Tarih: {new Date(report.createdAt).toLocaleString('tr-TR')}</Text>
        <Text style={{ color: STATUS_COLORS[report.status], fontWeight: 'bold' }}>Durum: {report.status}</Text>
        <Chips options={STATUSES} selected={report.status} onSelect={changeStatus} />
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>Konum bilgisi</Text>
        <Text>{report.address || 'Adres bulunamadı.'}</Text>
        <Text>Enlem: {report.location.latitude.toFixed(6)}</Text>
        <Text>Boylam: {report.location.longitude.toFixed(6)}</Text>
      </View>

      <ReportMap location={report.location} title={report.title} description={report.category} />
      <AppButton title="Haritada Aç" onPress={openMaps} />
      <AppButton title="Paylaş" color={colors.secondary} onPress={share} />
      <AppButton title="Bildirimi Sil" color={colors.danger} onPress={remove} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12, paddingBottom: 40 },
  center: { flex: 1, textAlign: 'center', marginTop: 60 },
  photo: { width: '100%', height: 190, borderRadius: 12 },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, gap: 8 },
  title: { fontSize: 23, fontWeight: 'bold' },
  subtitle: { fontSize: 18, fontWeight: 'bold' },
  category: { color: colors.primary, fontWeight: 'bold' },
  description: { fontSize: 16, lineHeight: 22 },
});

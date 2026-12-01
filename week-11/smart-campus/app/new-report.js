import { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import AppButton from '../components/AppButton';
import Chips from '../components/Chips';
import { CATEGORIES, colors } from '../constants/theme';
import { notify } from '../utils/dialog';
import { savePhoto } from '../utils/photos';
import { addReport } from '../utils/storage';

const PICKER_OPTIONS = { mediaTypes: ['images'], allowsEditing: true, quality: 0.6 };

export default function NewReportScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [photo, setPhoto] = useState(null);
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [locating, setLocating] = useState(false);
  const [saving, setSaving] = useState(false);

  async function takePhoto() {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        notify('İzin gerekli', 'Kamera erişimine izin vermelisiniz.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync(PICKER_OPTIONS);
      if (!result.canceled) setPhoto(result.assets[0].uri);
    } catch {
      notify('Hata', 'Kamera açılamadı.');
    }
  }

  async function pickPhoto() {
    try {
      const result = await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
      if (!result.canceled) setPhoto(result.assets[0].uri);
    } catch {
      notify('Hata', 'Galeri açılamadı.');
    }
  }

  async function locate() {
    setLocating(true);
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        notify('İzin gerekli', 'Konum erişimine izin vermelisiniz.');
        return;
      }
      if (!(await Location.hasServicesEnabledAsync())) {
        notify('Konum kapalı', 'Cihazın konum servisini açınız.');
        return;
      }

      const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const point = { latitude: coords.latitude, longitude: coords.longitude };
      setLocation(point);
      setAddress('');

      // A missing address must not discard the coordinates.
      try {
        const [first] = await Location.reverseGeocodeAsync(point);
        if (first) {
          const parts = [first.street, first.district, first.city || first.subregion, first.region, first.country];
          setAddress(parts.filter(Boolean).join(', '));
        }
      } catch {
        setAddress('Adres bilgisi alınamadı.');
      }
    } catch {
      notify('Hata', 'Konum alınamadı.');
    } finally {
      setLocating(false);
    }
  }

  async function save() {
    if (saving) return;
    if (!title.trim() || !description.trim()) return notify('Eksik bilgi', 'Başlık ve açıklama giriniz.');
    if (!photo) return notify('Eksik bilgi', 'Fotoğraf ekleyiniz.');
    if (!location) return notify('Eksik bilgi', 'Konum bilgisi alınız.');

    setSaving(true);
    try {
      const id = Date.now().toString();
      await addReport({
        id,
        title: title.trim(),
        description: description.trim(),
        category,
        photo: await savePhoto(photo, id),
        location,
        address,
        createdAt: new Date().toISOString(),
        status: 'Beklemede',
      });

      try {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch {
        console.log('Haptics kullanılamadı.');
      }
      notify('Başarılı', 'Bildiriminiz kaydedildi.');
      router.replace('/reports');
    } catch {
      notify('Hata', 'Bildirim kaydedilemedi.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Sorunun fotoğrafı</Text>
      {photo ? (
        <Image source={{ uri: photo }} style={styles.photo} />
      ) : (
        <View style={styles.placeholder}>
          <Text>Henüz fotoğraf eklenmedi.</Text>
        </View>
      )}
      <View style={styles.row}>
        <View style={styles.flex}>
          <AppButton title="Kamera" onPress={takePhoto} disabled={saving} />
        </View>
        <View style={styles.flex}>
          <AppButton title="Galeri" color={colors.secondary} onPress={pickPhoto} disabled={saving} />
        </View>
      </View>

      <Text style={styles.label}>Sorun başlığı</Text>
      <TextInput style={styles.input} placeholder="Örn: Kaldırım arızası" value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Sorun kategorisi</Text>
      <Chips options={CATEGORIES} selected={category} onSelect={setCategory} />

      <Text style={styles.label}>Açıklama</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Sorunu ayrıntılı olarak açıklayınız."
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Konum bilgisi</Text>
      <AppButton title={locating ? 'Konum alınıyor...' : 'Mevcut Konumumu Al'} onPress={locate} disabled={locating || saving} />
      {locating && <ActivityIndicator size="large" color={colors.primary} />}
      {location && (
        <View style={styles.locationCard}>
          <Text style={styles.locationTitle}>✓ Konum alındı</Text>
          <Text>Enlem: {location.latitude.toFixed(6)}</Text>
          <Text>Boylam: {location.longitude.toFixed(6)}</Text>
          <Text>Adres: {address || 'Adres bulunamadı.'}</Text>
        </View>
      )}

      <AppButton title={saving ? 'Kaydediliyor...' : 'Bildirimi Kaydet'} onPress={save} disabled={saving || locating} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 10, paddingBottom: 40 },
  label: { fontSize: 16, fontWeight: 'bold', color: colors.secondary, marginTop: 5 },
  photo: { width: '100%', height: 190, borderRadius: 12 },
  placeholder: { height: 130, borderRadius: 12, backgroundColor: colors.chip, justifyContent: 'center', alignItems: 'center' },
  row: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  input: { backgroundColor: colors.surface, borderWidth: 1, borderColor: '#CBD5E1', borderRadius: 10, padding: 14, fontSize: 16 },
  multiline: { minHeight: 90, textAlignVertical: 'top' },
  locationCard: { padding: 15, backgroundColor: '#DCEFE7', borderRadius: 10, gap: 6 },
  locationTitle: { fontWeight: 'bold', color: colors.primary },
});

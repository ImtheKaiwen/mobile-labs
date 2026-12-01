import { StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Header from './components/Header';

const student = {
  name: 'Kerem Keskinoğlu',
  number: '2310238001',
  department: 'Yazılım Mühendisliği',
  university: 'Karabük Üniversitesi',
};

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Header title="Mobil Programlama" subtitle="React Native + Expo" />
      <View style={styles.content}>
        <Text style={styles.heading}>İlk React Native Uygulamam</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Ad Soyad</Text>
          <Text style={styles.value}>{student.name}</Text>
          <Text style={styles.label}>Öğrenci No</Text>
          <Text style={styles.value}>{student.number}</Text>
          <Text style={styles.label}>Bölüm</Text>
          <Text style={styles.value}>{student.department}</Text>
          <Text style={styles.label}>Üniversite</Text>
          <Text style={styles.value}>{student.university}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 24 },
  heading: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 16 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 20 },
  label: { fontSize: 13, color: '#64748b', marginTop: 8 },
  value: { fontSize: 17, fontWeight: '600', color: '#0f172a' },
});

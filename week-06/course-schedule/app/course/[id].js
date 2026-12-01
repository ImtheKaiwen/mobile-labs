import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { courses } from '../../data/courses';

export default function CourseDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const course = courses.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      {course ? (
        <View style={styles.card}>
          <Text style={styles.name}>{course.name}</Text>
          <Text>Gün: {course.day}</Text>
          <Text>Saat: {course.time}</Text>
          <Text>Sınıf: {course.room}</Text>
          <Text>Öğretim Elemanı: {course.instructor}</Text>
        </View>
      ) : (
        <Text style={styles.message}>Bu numaraya ait bir ders bulunamadı.</Text>
      )}
      <Pressable style={styles.button} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
        <Text style={styles.buttonText}>Geri Dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 14 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, gap: 10 },
  name: { fontSize: 24, fontWeight: '800', color: '#1e1b4b' },
  message: { color: '#b91c1c', textAlign: 'center', fontSize: 16, marginTop: 30 },
  button: { backgroundColor: '#5b21b6', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

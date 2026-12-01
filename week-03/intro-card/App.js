import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function App() {
  const showProfile = () => console.log('Öğrenci bilgileri görüntülendi');
  const contact = () => console.log('İletişim butonuna basıldı');

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.card}>
        <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={styles.image} />
        <Text style={styles.title}>Kerem Keskinoğlu</Text>
        <Text style={styles.subtitle}>Yazılım Mühendisliği Öğrencisi</Text>
        <Text style={styles.description}>React Native ile mobil arayüz geliştirmeyi öğreniyorum.</Text>

        <View style={styles.location}>
          <Ionicons name="school" size={20} color="#475569" />
          <Text style={styles.locationText}>Karabük</Text>
        </View>

        <Pressable style={styles.button} onPress={showProfile}>
          <Ionicons name="eye" size={20} color="white" />
          <Text style={styles.buttonText}>Profili Gör</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.contactButton]} onPress={contact}>
          <Ionicons name="mail" size={22} color="white" />
          <Text style={styles.buttonText}>İletişim</Text>
        </Pressable>

        <View style={styles.menu}>
          <Ionicons name="logo-github" size={26} color="#334155" />
          <Ionicons name="logo-linkedin" size={26} color="#334155" />
          <Ionicons name="globe-outline" size={26} color="#334155" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1e1b4b' },
  card: { width: 300, backgroundColor: 'white', padding: 25, borderRadius: 18, alignItems: 'center' },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#64748b', marginTop: 5 },
  description: { fontSize: 14, color: '#475569', textAlign: 'center', marginVertical: 14 },
  location: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  locationText: { marginLeft: 5, fontSize: 16, color: '#475569' },
  button: { flexDirection: 'row', alignSelf: 'stretch', justifyContent: 'center', alignItems: 'center', backgroundColor: '#7c3aed', paddingVertical: 12, borderRadius: 10, gap: 8 },
  contactButton: { backgroundColor: '#0f766e', marginTop: 10 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  menu: { flexDirection: 'row', gap: 30, marginTop: 25 },
});

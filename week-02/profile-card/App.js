import { Alert, Image, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import ContactInfo from './components/ContactInfo';
import Interests from './components/Interests';

const profile = {
  name: 'Kerem Keskinoğlu',
  department: 'Yazılım Mühendisliği',
  university: 'Karabük Üniversitesi',
  bio: 'Mobil uygulama geliştirme, yapay zekâ ve kullanıcı deneyimi alanlarıyla ilgileniyorum.',
  email: 'student@example.com',
  phone: '05xx xxx xx xx',
  city: 'Karabük',
  interests: ['React Native', 'JavaScript', 'Yapay Zekâ'],
};

function notify(message) {
  console.log(message);
  if (Platform.OS === 'web') window.alert(message);
  else Alert.alert('Bilgi', message);
}

export default function App() {
  const shareProfile = () =>
    Share.share({ message: `${profile.name} - ${profile.department}` }).catch(() =>
      notify('Paylaşım bu cihazda desteklenmiyor.'),
    );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="dark" />
      <View style={styles.card}>
        <Image source={require('./assets/avatar.png')} style={styles.avatar} />
        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.department}>{profile.department}</Text>
        <Text style={styles.university}>{profile.university}</Text>
        <Text style={styles.bio}>{profile.bio}</Text>

        <ContactInfo email={profile.email} phone={profile.phone} city={profile.city} />
        <Interests items={profile.interests} />

        <View style={styles.actions}>
          <Pressable style={[styles.button, styles.primary]} onPress={() => notify('Mesaj gönder butonuna basıldı')}>
            <Ionicons name="send" size={18} color="#fff" />
            <Text style={styles.primaryText}>Mesaj Gönder</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={shareProfile}>
            <Ionicons name="share-social" size={18} color="#0f766e" />
            <Text style={styles.secondaryText}>Paylaş</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#ecfdf5' },
  content: { flexGrow: 1, justifyContent: 'center', padding: 20, paddingTop: 48 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 20, alignItems: 'center' },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 26, fontWeight: '800', color: '#0f172a' },
  department: { fontSize: 18, color: '#0f766e', marginTop: 4 },
  university: { fontSize: 15, color: '#64748b', marginTop: 2 },
  bio: { fontSize: 14, color: '#334155', textAlign: 'center', marginTop: 12, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 20, width: '100%' },
  button: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#0f766e' },
  primary: { backgroundColor: '#0f766e' },
  primaryText: { color: '#fff', fontWeight: '700' },
  secondaryText: { color: '#0f766e', fontWeight: '700' },
});

import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTickets } from '../context/TicketContext';

export default function NewTicketScreen() {
  const router = useRouter();
  const { addTicket } = useTickets();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    if (!title.trim() || !location.trim()) {
      setError('Başlık ve konum zorunludur.');
      return;
    }
    addTicket(title.trim(), location.trim());
    router.replace('/tickets');
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Arıza başlığı" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Konum" value={location} onChangeText={setLocation} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Kaydet</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12 },
  error: { color: '#b91c1c' },
  button: { backgroundColor: '#1d4ed8', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

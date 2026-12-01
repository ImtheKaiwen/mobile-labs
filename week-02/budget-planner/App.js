import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ResultCard from './components/ResultCard';
import { calculateBudget } from './budget';

const FIELDS = [
  { key: 'income', label: 'Aylık Gelir' },
  { key: 'rent', label: 'Kira / Konut' },
  { key: 'transport', label: 'Ulaşım' },
  { key: 'food', label: 'Yemek' },
  { key: 'bills', label: 'Faturalar' },
  { key: 'other', label: 'Diğer Giderler' },
];

const EMPTY = Object.fromEntries(FIELDS.map((field) => [field.key, '']));

export default function App() {
  const [form, setForm] = useState(EMPTY);
  const [result, setResult] = useState(null);

  const clear = () => {
    setForm(EMPTY);
    setResult(null);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <StatusBar style="dark" />
      <Text style={styles.title}>Kişisel Bütçe Hesaplayıcı</Text>

      <View style={styles.card}>
        {FIELDS.map((field) => (
          <View key={field.key} style={styles.field}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="0"
              accessibilityLabel={field.label}
              value={form[field.key]}
              onChangeText={(text) => setForm((previous) => ({ ...previous, [field.key]: text }))}
            />
          </View>
        ))}
      </View>

      <Pressable style={styles.button} onPress={() => setResult(calculateBudget(form, FIELDS))}>
        <Text style={styles.buttonText}>Bütçeyi Hesapla</Text>
      </Pressable>

      {result?.error && <Text style={styles.error}>{result.error}</Text>}
      {result && !result.error && <ResultCard result={result} />}

      <Pressable style={styles.clearButton} onPress={clear}>
        <Text style={styles.clearText}>Temizle</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f8fafc' },
  content: { padding: 20, paddingTop: 52, gap: 14 },
  title: { fontSize: 24, fontWeight: '800', color: '#0f172a' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, gap: 8 },
  field: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 14, fontWeight: '600', color: '#475569' },
  input: { width: 140, borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 8, fontSize: 15, textAlign: 'right' },
  button: { backgroundColor: '#0f172a', alignItems: 'center', padding: 14, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
  error: { color: '#b91c1c', fontWeight: '600', textAlign: 'center' },
  clearButton: { alignItems: 'center', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#0f172a' },
  clearText: { color: '#0f172a', fontWeight: '700' },
});

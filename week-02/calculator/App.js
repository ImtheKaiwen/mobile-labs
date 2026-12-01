import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { calculate, gradeAverage } from './calculations';

const OPERATIONS = [
  { key: 'add', label: 'Topla (+)' },
  { key: 'subtract', label: 'Çıkar (−)' },
  { key: 'multiply', label: 'Çarp (×)' },
  { key: 'divide', label: 'Böl (÷)' },
  { key: 'percent', label: 'Yüzde (%)' },
];

export default function App() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [result, setResult] = useState(null);
  const [midterm, setMidterm] = useState('');
  const [finalExam, setFinalExam] = useState('');
  const [grade, setGrade] = useState(null);

  const clear = () => {
    setFirst('');
    setSecond('');
    setResult(null);
    setMidterm('');
    setFinalExam('');
    setGrade(null);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <StatusBar style="dark" />
      <Text style={styles.title}>Hesaplama Aracı</Text>

      <View style={styles.card}>
        <NumberInput label="1. Sayı" value={first} onChangeText={setFirst} />
        <NumberInput label="2. Sayı" value={second} onChangeText={setSecond} />
        <View style={styles.grid}>
          {OPERATIONS.map((op) => (
            <Pressable key={op.key} style={styles.button} onPress={() => setResult(calculate(first, second, op.key))}>
              <Text style={styles.buttonText}>{op.label}</Text>
            </Pressable>
          ))}
        </View>
        {result && (
          <Text style={[styles.result, result.error && styles.error]}>{result.error ?? `Sonuç: ${result.value}`}</Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Not Ortalaması (Vize %40 · Final %60)</Text>
        <NumberInput label="Vize Notu" value={midterm} onChangeText={setMidterm} />
        <NumberInput label="Final Notu" value={finalExam} onChangeText={setFinalExam} />
        <Pressable style={styles.button} onPress={() => setGrade(gradeAverage(midterm, finalExam))}>
          <Text style={styles.buttonText}>Ortalamayı Hesapla</Text>
        </Pressable>
        {grade && (
          <Text style={[styles.result, grade.error && styles.error]}>
            {grade.error ?? `Ortalama: ${grade.value} · ${grade.passed ? 'Geçti' : 'Kaldı'}`}
          </Text>
        )}
      </View>

      <Pressable style={styles.clearButton} onPress={clear}>
        <Text style={styles.clearText}>Temizle</Text>
      </Pressable>
    </ScrollView>
  );
}

function NumberInput({ label, ...props }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} keyboardType="numeric" accessibilityLabel={label} placeholder="Bir sayı giriniz" {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f3ff' },
  content: { padding: 20, paddingTop: 52, gap: 14 },
  title: { fontSize: 28, fontWeight: '800', color: '#2e1065' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#2e1065' },
  label: { fontSize: 14, fontWeight: '600', color: '#475569', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ddd6fe', borderRadius: 10, padding: 10, fontSize: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { flexGrow: 1, minWidth: '30%', alignItems: 'center', backgroundColor: '#6d28d9', padding: 12, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
  result: { fontSize: 20, fontWeight: '800', color: '#166534', textAlign: 'center' },
  error: { color: '#b91c1c', fontSize: 15 },
  clearButton: { alignItems: 'center', padding: 14, borderRadius: 10, borderWidth: 1, borderColor: '#6d28d9' },
  clearText: { color: '#6d28d9', fontWeight: '700' },
});

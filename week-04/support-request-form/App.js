import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { confirm, notify } from './utils/dialog';

const CATEGORIES = ['Bilgisayar', 'Yazıcı', 'İnternet', 'Yazılım', 'Diğer'];
const PRIORITIES = [
  { label: 'Düşük', color: '#16a34a' },
  { label: 'Orta', color: '#ea580c' },
  { label: 'Yüksek', color: '#dc2626' },
];
const MIN_DESCRIPTION = 10;
const EMPTY_FORM = {
  name: '',
  unit: '',
  title: '',
  description: '',
  category: '',
  otherCategory: '',
  priority: 'Orta',
  urgent: false,
};

const priorityColor = (label) => PRIORITIES.find((item) => item.label === label).color;

function SupportForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [lastTicket, setLastTicket] = useState(null);

  const update = (key) => (value) => setForm((previous) => ({ ...previous, [key]: value }));

  const createTicket = () => {
    setLastTicket({
      ...form,
      id: `TLP-${Date.now().toString().slice(-6)}`,
      category: form.category === 'Diğer' ? `Diğer: ${form.otherCategory.trim()}` : form.category,
    });
    setForm(EMPTY_FORM);
    notify('Başarılı', 'Destek talebiniz oluşturuldu.');
  };

  const submit = () => {
    const required = [form.name, form.unit, form.title, form.description];
    if (required.some((value) => !value.trim()) || !form.category) {
      notify('Eksik bilgi', 'Lütfen * işaretli alanların tamamını doldurunuz.');
      return;
    }
    if (form.category === 'Diğer' && !form.otherCategory.trim()) {
      notify('Eksik bilgi', 'Lütfen arıza türünü açıklayınız.');
      return;
    }
    if (form.urgent) {
      confirm('Acil talep', 'Acil müdahale talebi gönderilsin mi?', createTicket);
      return;
    }
    createTicket();
  };

  const descriptionLength = form.description.trim().length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Teknik Destek Sistemi</Text>
        <Text style={styles.subtitle}>Yeni Arıza Bildirimi</Text>

        {lastTicket && (
          <View style={[styles.summary, { borderLeftColor: priorityColor(lastTicket.priority) }]}>
            <Text style={styles.summaryId}>Son Talep · {lastTicket.id}</Text>
            <Text style={styles.summaryTitle}>{lastTicket.title}</Text>
            <Text>{lastTicket.name} · {lastTicket.unit}</Text>
            <Text>{lastTicket.category}</Text>
            <Text style={{ color: priorityColor(lastTicket.priority), fontWeight: '700' }}>
              {lastTicket.priority} öncelik{lastTicket.urgent ? ' · ACİL' : ''}
            </Text>
          </View>
        )}

        <Field label="Ad Soyad *" placeholder="Adınızı ve soyadınızı giriniz" value={form.name} onChangeText={update('name')} />
        <Field label="Birim *" placeholder="Örn: Öğrenci İşleri" value={form.unit} onChangeText={update('unit')} />
        <Field label="Arıza Başlığı *" placeholder="Örn: Bilgisayar açılmıyor" value={form.title} onChangeText={update('title')} />
        <Field
          label="Arıza Açıklaması *"
          placeholder="Sorunu ayrıntılı açıklayınız"
          value={form.description}
          onChangeText={update('description')}
          multiline
          textAlignVertical="top"
          style={styles.textArea}
        />
        <Text style={[styles.counter, { color: descriptionLength < MIN_DESCRIPTION ? '#dc2626' : '#16a34a' }]}>
          {descriptionLength} karakter
        </Text>

        <Text style={styles.label}>Arıza Kategorisi *</Text>
        <View style={styles.options}>
          {CATEGORIES.map((item) => (
            <Option key={item} label={item} selected={form.category === item} onPress={() => update('category')(item)} />
          ))}
        </View>
        {form.category === 'Diğer' && (
          <Field label="Arıza Türü *" placeholder="Arıza türünü yazınız" value={form.otherCategory} onChangeText={update('otherCategory')} />
        )}

        <Text style={styles.label}>Öncelik Seviyesi</Text>
        <View style={styles.options}>
          {PRIORITIES.map(({ label, color }) => (
            <Option key={label} label={label} color={color} selected={form.priority === label} onPress={() => update('priority')(label)} />
          ))}
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchText}>Acil Müdahale Talebi</Text>
          <Switch value={form.urgent} onValueChange={update('urgent')} />
        </View>

        <Pressable style={styles.submit} onPress={submit}>
          <Text style={styles.submitText}>Talep Oluştur</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Field({ label, style, ...props }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={[styles.input, style]} accessibilityLabel={label} {...props} />
    </View>
  );
}

function Option({ label, selected, color = '#2563eb', onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.option, selected && { backgroundColor: color, borderColor: color }]}>
      <Text style={[styles.optionText, selected && styles.optionTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SupportForm />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  content: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 17, color: '#2563eb', marginTop: 4, marginBottom: 6 },
  summary: { backgroundColor: '#fff', borderRadius: 10, borderLeftWidth: 6, padding: 14, marginTop: 8, gap: 3 },
  summaryId: { color: '#64748b', fontSize: 12, fontWeight: '700' },
  summaryTitle: { fontSize: 17, fontWeight: '700' },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 6, color: '#334155' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, backgroundColor: '#fff', padding: 12, fontSize: 15 },
  textArea: { minHeight: 90 },
  counter: { fontSize: 12, textAlign: 'right', marginTop: 4 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: { paddingVertical: 10, paddingHorizontal: 14, backgroundColor: '#e2e8f0', borderRadius: 8, borderWidth: 1, borderColor: '#cbd5e1' },
  optionText: { color: '#334155', fontWeight: '500' },
  optionTextSelected: { color: '#fff' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, padding: 14, backgroundColor: '#fff', borderRadius: 10 },
  switchText: { fontSize: 15, fontWeight: '500', color: '#334155' },
  submit: { backgroundColor: '#1d4ed8', alignItems: 'center', padding: 15, borderRadius: 10, marginTop: 20 },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

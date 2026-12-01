import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Chips from './Chips';
import { CATEGORIES } from '../constants';

const DOUBLE_TAP_GUARD_MS = 1000;

export default function TicketForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [errors, setErrors] = useState({});
  // A ref changes immediately, so a second tap is rejected even before React re-renders.
  const lastSubmit = useRef(0);

  const save = () => {
    if (Date.now() - lastSubmit.current < DOUBLE_TAP_GUARD_MS) return;

    const nextErrors = {
      title: title.trim() ? null : 'Başlık boş olamaz.',
      description: description.trim() ? null : 'Açıklama boş olamaz.',
    };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.description) return;

    lastSubmit.current = Date.now();
    onSubmit({ title: title.trim(), description: description.trim(), category });
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
  };

  return (
    <View style={styles.card}>
      <TextInput style={[styles.input, errors.title && styles.invalid]} placeholder="Talep başlığı" value={title} onChangeText={setTitle} />
      {errors.title && <Text style={styles.error}>{errors.title}</Text>}
      <TextInput
        style={[styles.input, styles.multiline, errors.description && styles.invalid]}
        placeholder="Açıklama"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      {errors.description && <Text style={styles.error}>{errors.description}</Text>}
      <Chips options={CATEGORIES} selected={category} onSelect={setCategory} />
      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Kaydet</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, gap: 8 },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 10 },
  multiline: { minHeight: 60, textAlignVertical: 'top' },
  invalid: { borderColor: '#dc2626' },
  error: { color: '#dc2626', fontSize: 12 },
  button: { backgroundColor: '#2563eb', borderRadius: 8, alignItems: 'center', padding: 12 },
  buttonText: { color: '#fff', fontWeight: '700' },
});

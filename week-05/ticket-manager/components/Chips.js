import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Chips({ options, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Pressable key={option} onPress={() => onSelect(option)} style={[styles.chip, selected === option && styles.selected]}>
          <Text style={[styles.text, selected === option && styles.selectedText]}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#e2e8f0' },
  selected: { backgroundColor: '#0f172a' },
  text: { color: '#334155', fontWeight: '600', fontSize: 13 },
  selectedText: { color: '#fff' },
});

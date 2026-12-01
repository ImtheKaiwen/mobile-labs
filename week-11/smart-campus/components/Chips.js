import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/theme';

export default function Chips({ options, selected, onSelect }) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Pressable key={option} onPress={() => onSelect(option)} style={[styles.chip, selected === option && styles.selected]}>
          <Text style={{ color: selected === option ? '#FFFFFF' : colors.secondary }}>{option}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, backgroundColor: colors.chip, borderRadius: 20 },
  selected: { backgroundColor: colors.primary },
});

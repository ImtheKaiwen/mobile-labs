import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

export default function AppButton({ title, onPress, color = colors.primary, disabled = false }) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: color, opacity: disabled ? 0.5 : pressed ? 0.7 : 1 }]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { padding: 15, borderRadius: 10, alignItems: 'center' },
  text: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

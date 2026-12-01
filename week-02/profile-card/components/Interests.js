import { StyleSheet, Text, View } from 'react-native';

export default function Interests({ items }) {
  return (
    <View style={styles.container}>
      {items.map((item) => (
        <View key={item} style={styles.tag}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginTop: 16 },
  tag: { backgroundColor: '#ccfbf1', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999 },
  text: { color: '#115e59', fontSize: 13, fontWeight: '600' },
});

import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function Screen({ title, description, actions }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actions.map((action) => (
        <Pressable key={action.label} style={styles.button} onPress={action.onPress}>
          <Text style={styles.buttonText}>{action.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 14 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0c4a6e' },
  description: { color: '#475569', textAlign: 'center' },
  button: { alignSelf: 'stretch', alignItems: 'center', backgroundColor: '#0369a1', padding: 14, borderRadius: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
});

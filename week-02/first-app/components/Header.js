import { StyleSheet, Text, View } from 'react-native';

export default function Header({ title, subtitle }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#1d4ed8', paddingTop: 56, paddingBottom: 24, paddingHorizontal: 24 },
  title: { color: '#fff', fontSize: 26, fontWeight: '800' },
  subtitle: { color: '#bfdbfe', fontSize: 15, marginTop: 4 },
});

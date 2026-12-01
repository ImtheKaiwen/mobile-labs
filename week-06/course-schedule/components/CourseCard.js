import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CourseCard({ course, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.time}>
        <Text style={styles.day}>{course.day}</Text>
        <Text style={styles.hour}>{course.time}</Text>
      </View>
      <View>
        <Text style={styles.name}>{course.name}</Text>
        <Text style={styles.room}>{course.room}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderRadius: 12, padding: 14 },
  time: { width: 90, alignItems: 'center', backgroundColor: '#ede9fe', borderRadius: 8, paddingVertical: 8 },
  day: { fontSize: 12, color: '#5b21b6', fontWeight: '700' },
  hour: { fontSize: 18, color: '#4c1d95', fontWeight: '800' },
  name: { fontSize: 16, fontWeight: '700', color: '#1e1b4b' },
  room: { color: '#64748b', marginTop: 2 },
});

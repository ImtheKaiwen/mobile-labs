import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import CourseCard from '../components/CourseCard';
import { courses, DAY_FILTERS } from '../data/courses';

export default function ScheduleScreen() {
  const router = useRouter();
  const [day, setDay] = useState('Tümü');
  const visible = courses.filter((course) => day === 'Tümü' || course.day === day);

  return (
    <FlatList
      data={visible}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.filters}>
          {DAY_FILTERS.map((item) => (
            <Pressable key={item} onPress={() => setDay(item)} style={[styles.filter, day === item && styles.selected]}>
              <Text style={[styles.filterText, day === item && styles.selectedText]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      }
      renderItem={({ item }) => <CourseCard course={item} onPress={() => router.push(`/course/${item.id}`)} />}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filter: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#ddd6fe' },
  selected: { backgroundColor: '#5b21b6' },
  filterText: { color: '#4c1d95', fontWeight: '600' },
  selectedText: { color: '#fff' },
});

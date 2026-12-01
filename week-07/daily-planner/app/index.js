import { ScrollView, StyleSheet, useColorScheme } from 'react-native';
import ThemedView from '../components/ThemedView';
import ThemedLogo from '../components/ThemedLogo';
import ThemedText from '../components/ThemedText';
import ThemedCard from '../components/ThemedCard';
import Spacer from '../components/Spacer';
import { Colors } from '../constants/Colors';

const PRIORITY = 'React Native labını tamamla';
const PLAN = [
  { time: '09:00', task: 'Derse gir' },
  { time: '12:30', task: 'Öğle arası ver' },
  { time: '15:00', task: 'Ödev kontrolü yap' },
  { time: '20:00', task: 'Kitap oku' },
];

export default function DailyPlanScreen() {
  const theme = Colors[useColorScheme()] ?? Colors.light;

  return (
    <ThemedView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedLogo />
        <Spacer height={20} />
        <ThemedText title style={styles.title}>Günlük Planım</ThemedText>
        <Spacer height={8} />
        <ThemedText>Bugün yapmam gereken işler</ThemedText>
        <Spacer height={24} />

        <ThemedCard style={[styles.priority, { borderLeftColor: theme.accent }]}>
          <ThemedText title style={styles.time}>Bugünün Önceliği</ThemedText>
          <Spacer height={8} />
          <ThemedText>{PRIORITY}</ThemedText>
        </ThemedCard>

        {PLAN.map((item) => (
          <ThemedView key={item.time}>
            <Spacer height={14} />
            <ThemedCard>
              <ThemedText title style={styles.time}>{item.time}</ThemedText>
              <Spacer height={8} />
              <ThemedText>{item.task}</ThemedText>
            </ThemedCard>
          </ThemedView>
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, paddingTop: 56 },
  title: { fontSize: 28, fontWeight: '800' },
  time: { fontSize: 18, fontWeight: '700' },
  priority: { borderLeftWidth: 6 },
});

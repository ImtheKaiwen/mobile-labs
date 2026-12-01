import { useRouter } from 'expo-router';
import Screen from '../components/Screen';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Screen
      title="Expo Router Örneği"
      description="Dosya tabanlı yönlendirme: app/ klasöründeki her dosya bir ekrandır."
      actions={[
        { label: 'Hakkında Sayfasına Git', onPress: () => router.push('/about') },
        { label: 'İletişim Sayfasına Git', onPress: () => router.push('/contact') },
      ]}
    />
  );
}

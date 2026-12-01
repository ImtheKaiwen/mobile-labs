import { useRouter } from 'expo-router';
import Screen from '../components/Screen';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <Screen
      title="Hakkında"
      description="Bu ekran Expo Router ile açıldı."
      actions={[
        { label: 'İletişim Sayfasına Git', onPress: () => router.push('/contact') },
        { label: 'Geri Dön', onPress: () => (router.canGoBack() ? router.back() : router.replace('/')) },
      ]}
    />
  );
}

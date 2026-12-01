import { useRouter } from 'expo-router';
import Screen from '../components/Screen';

export default function ContactScreen() {
  const router = useRouter();

  return (
    <Screen
      title="İletişim"
      description="E-posta: student@example.com"
      actions={[{ label: 'Geri Dön', onPress: () => (router.canGoBack() ? router.back() : router.replace('/')) }]}
    />
  );
}

import { Redirect, Stack } from 'expo-router';
import { LoadingState } from '../../components/Screen';
import { useAuth } from '../../context/AuthContext';

export default function AuthLayout() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingState label="Oturum kontrol ediliyor..." />;
  if (user) return <Redirect href="/dashboard" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}

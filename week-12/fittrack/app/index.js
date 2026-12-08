import { Redirect } from 'expo-router';
import { LoadingState } from '../components/Screen';
import { useAuth } from '../context/AuthContext';

export default function IndexRoute() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingState label="Oturum kontrol ediliyor..." />;
  return <Redirect href={user ? '/dashboard' : '/sign-in'} />;
}

import { Tabs, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';
import { FeedbackBanner, LoadingState } from '../../components/Screen';
import { useAuth } from '../../context/AuthContext';
import { useThemePreference } from '../../context/ThemeContext';
import { themeColors } from '../../constants/theme';

const TAB_ICONS = {
  dashboard: 'home-outline',
  activity: 'walk-outline',
  history: 'time-outline',
  badges: 'trophy-outline',
  profile: 'person-outline',
};

export default function MainLayout() {
  const { user, loading, error } = useAuth();
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];

  if (loading) return <LoadingState label="Oturum kontrol ediliyor..." />;
  if (!user) return <Redirect href="/sign-in" />;

  return (
    <View className="flex-1 bg-background">
      <Tabs
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.mutedForeground,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            minHeight: 62,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontFamily: 'Andika_700Bold',
            fontSize: 11,
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name={TAB_ICONS[route.name] || 'pulse-outline'}
              size={size}
              color={color}
              accessible={false}
            />
          ),
        })}
      >
        <Tabs.Screen name="dashboard" options={{ title: 'Ana Sayfa' }} />
        <Tabs.Screen name="activity" options={{ title: 'Aktivite' }} />
        <Tabs.Screen name="history" options={{ title: 'Geçmiş' }} />
        <Tabs.Screen name="badges" options={{ title: 'Rozetler' }} />
        <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
        <Tabs.Screen name="stats" options={{ title: 'İstatistikler', href: null }} />
        <Tabs.Screen name="sensors" options={{ title: 'Sensörler', href: null }} />
        <Tabs.Screen name="records" options={{ title: 'Kişisel Rekorlar', href: null }} />
      </Tabs>
      {error ? <FeedbackBanner tone="info">{error}</FeedbackBanner> : null}
    </View>
  );
}

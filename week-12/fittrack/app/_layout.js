import '../global.css';
import { Stack } from 'expo-router';
import { ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { PortalHost } from '@rn-primitives/portal';
import { useFonts } from 'expo-font';
import {
  Andika_400Regular,
  Andika_700Bold,
} from '@expo-google-fonts/andika';
import { MarckScript_400Regular } from '@expo-google-fonts/marck-script';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider, useThemePreference } from '../context/ThemeContext';
import { navigationTheme } from '../constants/theme';
import { LoadingState, FeedbackBanner } from '../components/Screen';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Andika_400Regular,
    Andika_700Bold,
    MarckScript_400Regular,
  });

  if (!fontsLoaded && !fontError) return <LoadingState label="Yazı tipleri yükleniyor..." />;
  if (fontError) {
    return (
      <SafeAreaProvider>
        <FeedbackBanner>Yazı tipleri yüklenemedi. İnternet bağlantısını kontrol edip uygulamayı yeniden başlat.</FeedbackBanner>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ThemeProvider>
          <ThemedNavigation />
        </ThemeProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

function ThemedNavigation() {
  const { resolvedScheme } = useThemePreference();
  const theme = navigationTheme[resolvedScheme];

  return (
    <NavigationThemeProvider value={theme}>
      <StatusBar style={resolvedScheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <PortalHost />
    </NavigationThemeProvider>
  );
}

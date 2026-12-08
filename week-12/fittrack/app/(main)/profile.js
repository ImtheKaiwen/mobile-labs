import { useEffect, useState } from 'react';
import { Alert, Pressable, Switch, View } from 'react-native';
import { useRouter } from 'expo-router';
import { signOut, updateProfile } from 'firebase/auth';
import { Ionicons } from '@expo/vector-icons';
import {
  ActionButton,
  BodyText,
  EmptyState,
  FeedbackBanner,
  PageHeader,
  Screen,
  SectionHeading,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Text } from '../../components/ui/text';
import { useAuth } from '../../context/AuthContext';
import { useThemePreference } from '../../context/ThemeContext';
import { useProfile } from '../../hooks/useFitTrack';
import { auth } from '../../services/firebase';
import {
  cancelReminder,
  scheduleReminder,
  scheduleTestNotification,
} from '../../services/notificationService';
import { saveProfile } from '../../services/firestoreService';
import { validateProfile } from '../../utils/validation';

const THEME_OPTIONS = [
  { value: 'system', label: 'Sistem' },
  { value: 'light', label: 'Açık' },
  { value: 'dark', label: 'Koyu' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const profileQuery = useProfile();
  const { preference, changePreference, error: themeError } = useThemePreference();
  const [name, setName] = useState('');
  const [dailyGoal, setDailyGoal] = useState('8000');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [hour, setHour] = useState('18');
  const [minute, setMinute] = useState('0');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const profile = profileQuery.data;
    if (!profile) return;
    setName(profile.name || user?.displayName || '');
    setDailyGoal(String(profile.dailyGoal || 8000));
    setReminderEnabled(Boolean(profile.reminderEnabled));
    setHour(String(profile.reminderHour ?? 18));
    setMinute(String(profile.reminderMinute ?? 0));
  }, [profileQuery.data, user?.displayName]);

  async function saveSettings() {
    if (busy || profileQuery.loading) return;
    const settings = {
      name: name.trim(),
      dailyGoal: Number(dailyGoal),
      hour: Number(hour),
      minute: Number(minute),
    };
    const validationError = validateProfile(settings);
    if (validationError) {
      setError(validationError);
      setNotice(null);
      return;
    }

    setBusy(true);
    setError(null);
    setNotice(null);
    const profile = {
      name: settings.name,
      email: user?.email || '',
      dailyGoal: settings.dailyGoal,
      reminderEnabled,
      reminderHour: settings.hour,
      reminderMinute: settings.minute,
    };
    try {
      if (auth?.currentUser) {
        await updateProfile(auth.currentUser, { displayName: settings.name });
      }
      await saveProfile(user.uid, profile);
      if (reminderEnabled) {
        try {
          const scheduled = await scheduleReminder(user.uid, settings.hour, settings.minute);
          if (!scheduled) {
            await saveProfile(user.uid, { reminderEnabled: false });
            setReminderEnabled(false);
            setNotice('Profil kaydedildi. Bildirim izni verilmediği için hatırlatma kapalı.');
          } else {
            setNotice('Profil ve günlük hatırlatma kaydedildi.');
          }
        } catch (_notificationError) {
          await saveProfile(user.uid, { reminderEnabled: false });
          setReminderEnabled(false);
          setError('Profil kaydedildi ancak hatırlatma kurulamadı; hatırlatma kapatıldı.');
        }
      } else {
        try {
          await cancelReminder(user.uid);
          setNotice('Profil ayarların kaydedildi.');
        } catch (_cancelError) {
          setError('Profil kaydedildi ancak daha önce planlanan bildirim iptal edilemedi.');
        }
      }
    } catch (_saveError) {
      setError('Profil güncellenemedi. Bağlantını kontrol edip yeniden dene.');
    } finally {
      setBusy(false);
    }
  }

  async function testReminder() {
    try {
      const scheduled = await scheduleTestNotification();
      if (!scheduled) {
        setError('Bildirim izni verilmedi. Cihaz ayarlarından izin verebilirsin.');
        setNotice(null);
      } else {
        setError(null);
        setNotice('Test bildirimi 5 saniye içinde gönderilecek.');
      }
    } catch (_notificationError) {
      setError('Test bildirimi kurulamadı.');
      setNotice(null);
    }
  }

  function confirmSignOut() {
    Alert.alert('Oturumu kapat?', 'Kaydedilmemiş değişiklikler kaybolur.', [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: async () => {
          try {
            if (user?.uid) await cancelReminder(user.uid);
            await signOut(auth);
            router.replace('/sign-in');
          } catch (_signOutError) {
            setError('Oturum kapatılamadı. Yeniden dene.');
          }
        },
      },
    ]);
  }

  if (profileQuery.loading) {
    return (
      <Screen>
        <PageHeader title="Profilim" />
        <EmptyState title="Profil yükleniyor" description="Ayarların getiriliyor." />
      </Screen>
    );
  }

  return (
    <Screen keyboard>
      <PageHeader title="Profilim" subtitle={user?.email || 'Hesap ve uygulama tercihlerini yönet.'} />
      {profileQuery.error ? <FeedbackBanner>{profileQuery.error}</FeedbackBanner> : null}
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {notice ? <FeedbackBanner tone="success">{notice}</FeedbackBanner> : null}
      {themeError ? <FeedbackBanner tone="info">{themeError}</FeedbackBanner> : null}
      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-5 px-4 py-4">
          <SectionHeading title="Hesap bilgileri" />
          <FormField label="Ad" value={name} onChangeText={setName} editable={!busy} autoComplete="name" />
          <FormField
            label="Günlük adım hedefi"
            value={dailyGoal}
            onChangeText={setDailyGoal}
            editable={!busy}
            keyboardType="number-pad"
          />
          <BodyText className="text-sm text-muted-foreground">
            Hedef, ana sayfadaki günlük ilerleme ve rozet hesaplamalarında kullanılır.
          </BodyText>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-5 px-4 py-4">
          <SectionHeading title="Görünüm" />
          <BodyText className="text-sm text-muted-foreground">Tema tercihi bu cihazda saklanır.</BodyText>
          <View className="flex-row gap-2">
            {THEME_OPTIONS.map((option) => (
              <Pressable
                key={option.value}
                accessibilityRole="radio"
                accessibilityState={{ checked: preference === option.value }}
                onPress={() => changePreference(option.value).catch(() => {})}
                className={`min-h-12 flex-1 items-center justify-center rounded-xl border ${
                  preference === option.value ? 'border-primary bg-secondary' : 'border-border bg-card'
                }`}
              >
                <Text className="text-sm text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </CardContent>
      </Card>

      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-5 px-4 py-4">
          <SectionHeading title="Günlük hatırlatma" />
          <View className="flex-row items-center justify-between gap-4">
            <BodyText className="flex-1">Her gün bildirim al</BodyText>
            <Switch
              accessibilityLabel="Günlük hatırlatmayı aç veya kapat"
              value={reminderEnabled}
              onValueChange={setReminderEnabled}
              disabled={busy}
            />
          </View>
          <View className="flex-row gap-3">
            <FormField
              label="Saat"
              value={hour}
              onChangeText={setHour}
              editable={!busy && reminderEnabled}
              keyboardType="number-pad"
              containerClassName="flex-1"
            />
            <FormField
              label="Dakika"
              value={minute}
              onChangeText={setMinute}
              editable={!busy && reminderEnabled}
              keyboardType="number-pad"
              containerClassName="flex-1"
            />
          </View>
          <ActionButton variant="outline" onPress={testReminder} disabled={busy}>
            Test Bildirimi Gönder
          </ActionButton>
        </CardContent>
      </Card>

      <ActionButton onPress={saveSettings} disabled={busy || profileQuery.loading}>
        {busy ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
      </ActionButton>
      <ActionButton variant="destructive" onPress={confirmSignOut} disabled={busy}>
        <Ionicons name="log-out-outline" size={18} color="white" />
        Oturumu Kapat
      </ActionButton>
    </Screen>
  );
}

function FormField({ label, containerClassName = '', ...props }) {
  return (
    <View className={`gap-2 ${containerClassName}`}>
      <Label className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>{label}</Label>
      <Input accessibilityLabel={label} className="h-12 rounded-xl" {...props} />
    </View>
  );
}

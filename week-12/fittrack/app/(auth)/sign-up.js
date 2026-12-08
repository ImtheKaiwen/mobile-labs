import { useState } from 'react';
import { View } from 'react-native';
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { Link } from 'expo-router';
import {
  ActionButton,
  BodyText,
  FeedbackBanner,
  PageHeader,
  Screen,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Text } from '../../components/ui/text';
import { useAuth } from '../../context/AuthContext';
import { createProfile } from '../../services/firestoreService';
import { auth } from '../../services/firebase';
import { validateCredentials } from '../../utils/validation';

export default function SignUpScreen() {
  const { firebaseConfigured } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  async function signUp() {
    const credentialsError = validateCredentials({ email, password });
    if (credentialsError) return setError(credentialsError);
    if (!name.trim()) return setError('Ad alanını doldur.');
    if (password !== confirmation) return setError('Şifreler eşleşmiyor.');
    if (!auth) return setError('Firebase yapılandırılmamış. README içindeki kurulum adımlarını tamamla.');

    setBusy(true);
    setError(null);
    setNotice(null);
    let accountCreated = false;
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      accountCreated = true;
      await updateProfile(credential.user, { displayName: name.trim() });
      await createProfile(credential.user.uid, {
        name: name.trim(),
        email: credential.user.email,
        dailyGoal: 8000,
        reminderEnabled: false,
        reminderHour: 18,
        reminderMinute: 0,
      });
    } catch (signUpError) {
      setError(
        accountCreated
          ? 'Hesabın açıldı ancak profil kaydedilemedi. Oturum açtıktan sonra profil ayarlarını kaydetmeyi dene.'
          : signUpError.code === 'auth/email-already-in-use'
            ? 'Bu e-posta adresiyle zaten hesap var.'
            : signUpError.code === 'auth/weak-password'
              ? 'Şifre en az 6 karakter olmalı.'
              : 'Hesap oluşturulamadı. E-posta adresini ve bağlantını kontrol et.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen keyboard>
      <PageHeader title="FitTrack" subtitle="Yeni bir başlangıç yap." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {notice ? <FeedbackBanner tone="success">{notice}</FeedbackBanner> : null}
      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-5 px-5 py-5">
          <Text variant="h3" className="text-2xl text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
            Hesap oluştur
          </Text>
          <View className="gap-4">
            <SignUpField label="Adın" value={name} onChangeText={setName} editable={!busy} />
            <SignUpField
              label="E-posta adresi"
              value={email}
              onChangeText={setEmail}
              editable={!busy}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <SignUpField
              label="Şifre"
              value={password}
              onChangeText={setPassword}
              editable={!busy}
              secureTextEntry
              autoComplete="new-password"
            />
            <SignUpField
              label="Şifre tekrar"
              value={confirmation}
              onChangeText={setConfirmation}
              editable={!busy}
              secureTextEntry
              autoComplete="new-password"
              onSubmitEditing={signUp}
            />
          </View>
          <BodyText className="text-sm text-muted-foreground">
            Şifren en az 6 karakter olmalı. Şifreler Firebase Authentication tarafından korunur.
          </BodyText>
          <ActionButton onPress={signUp} disabled={busy || !firebaseConfigured}>
            {busy ? 'Hesap oluşturuluyor...' : 'Kayıt Ol'}
          </ActionButton>
          <Link href="/sign-in" asChild>
            <ActionButton variant="outline" disabled={busy}>
              Giriş Ekranına Dön
            </ActionButton>
          </Link>
        </CardContent>
      </Card>
    </Screen>
  );
}

function SignUpField({ label, ...props }) {
  return (
    <View className="gap-2">
      <Label className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>{label}</Label>
      <Input accessibilityLabel={label} className="h-12 rounded-xl" {...props} />
    </View>
  );
}

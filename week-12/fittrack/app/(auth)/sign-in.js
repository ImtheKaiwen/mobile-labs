import { useState } from 'react';
import { View } from 'react-native';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import { Link } from 'expo-router';
import { ActionButton, FeedbackBanner, PageHeader, Screen } from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Text } from '../../components/ui/text';
import { useAuth } from '../../context/AuthContext';
import { auth } from '../../services/firebase';
import { validateCredentials } from '../../utils/validation';

export default function SignInScreen() {
  const { firebaseConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  async function signIn() {
    const validationError = validateCredentials({ email, password });
    if (validationError) return setError(validationError);
    if (!auth) return setError('Firebase yapılandırılmamış. README içindeki kurulum adımlarını tamamla.');
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (signInError) {
      setError(
        signInError.code === 'auth/invalid-credential'
          ? 'E-posta veya şifre hatalı.'
          : 'Giriş yapılamadı. İnternet bağlantısını ve hesap bilgilerini kontrol et.',
      );
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setError('Şifre sıfırlamak için önce geçerli e-posta adresini gir.');
    }
    if (!auth) return setError('Firebase yapılandırılmamış. Kurulum adımlarını tamamla.');
    setBusy(true);
    setError(null);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice('E-posta adresin kayıtlıysa şifre sıfırlama bağlantısı gönderildi.');
    } catch (_resetError) {
      setError('Şifre sıfırlama isteği gönderilemedi. E-posta adresini ve bağlantını kontrol et.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen keyboard contentClassName="justify-center">
      <PageHeader title="FitTrack" subtitle="Her adım, yeni bir başlangıç." />
      {!firebaseConfigured ? (
        <FeedbackBanner>
          Firebase bağlantısı henüz ayarlanmadı. `.env.example` dosyasını `.env` olarak kopyala ve kendi Firebase web uygulama değerlerini ekle.
        </FeedbackBanner>
      ) : null}
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {notice ? <FeedbackBanner tone="success">{notice}</FeedbackBanner> : null}
      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-5 px-5 py-5">
          <ViewTitle title="Hoş geldin" />
          <View className="gap-4">
            <View className="gap-2">
              <Label nativeID="email-label" className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>E-posta adresi</Label>
              <Input
                accessibilityLabel="E-posta adresi"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                value={email}
                onChangeText={setEmail}
                editable={!busy}
                returnKeyType="next"
                className="h-12 rounded-xl"
              />
            </View>
            <View className="gap-2">
              <Label nativeID="password-label" className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>Şifre</Label>
              <Input
                accessibilityLabel="Şifre"
                secureTextEntry
                autoComplete="password"
                textContentType="password"
                value={password}
                onChangeText={setPassword}
                editable={!busy}
                onSubmitEditing={signIn}
                className="h-12 rounded-xl"
              />
            </View>
          </View>
          <ActionButton onPress={signIn} disabled={busy || !firebaseConfigured}>
            {busy ? 'İşlem yapılıyor...' : 'Giriş Yap'}
          </ActionButton>
          <ActionButton variant="outline" onPress={resetPassword} disabled={busy || !firebaseConfigured}>
            Şifremi Unuttum
          </ActionButton>
          <Link href="/sign-up" asChild>
            <ActionButton variant="secondary" disabled={busy}>
              Yeni Hesap Oluştur
            </ActionButton>
          </Link>
        </CardContent>
      </Card>
    </Screen>
  );
}

function ViewTitle({ title }) {
  return <Text variant="h3" className="text-2xl text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>{title}</Text>;
}

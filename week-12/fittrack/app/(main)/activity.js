import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ACTIVITY_TYPES } from '../../constants/activityTypes';
import { themeColors } from '../../constants/theme';
import { MetricCard } from '../../components/MetricCard';
import RouteMap from '../../components/RouteMap';
import {
  ActionButton,
  BodyText,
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
import { useWorkout } from '../../hooks/useWorkout';
import {
  createActivity,
  createBadgeOnce,
  getActivities,
} from '../../services/firestoreService';
import { sendLocalNotification } from '../../services/notificationService';
import {
  calculateSpeed,
  distanceFromSteps,
  estimateCalories,
  formatDuration,
  formatNumber,
  getEligibleBadges,
  localDate,
} from '../../utils/calculations';
import { parseLocalizedNumber, validateActivity } from '../../utils/validation';

export default function ActivityScreen() {
  const { user } = useAuth();
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const profileQuery = useProfile();
  const workout = useWorkout();
  const [type, setType] = useState('walk');
  const [manualSteps, setManualSteps] = useState('');
  const [manualMinutes, setManualMinutes] = useState('');
  const [manualDistance, setManualDistance] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  const manual = workout.status === 'manual';
  const canSave = manual || workout.status === 'finished';
  const stepSource = type === 'cycle'
    ? 'none'
    : !manual && workout.hasStepSensor
      ? 'sensor'
      : 'manual';
  const selectedSteps = stepSource === 'none'
    ? 0
    : stepSource === 'sensor'
      ? workout.steps
      : parseLocalizedNumber(manualSteps);
  const duration = manual
    ? Math.round(parseLocalizedNumber(manualMinutes) * 60)
    : workout.seconds;
  const distanceSource = !manual && workout.hasGPS && workout.distance > 0
    ? 'gps'
    : manualDistance.trim()
      ? 'manual'
      : type === 'cycle'
        ? 'manual'
        : 'step_estimate';
  const selectedDistance = distanceSource === 'gps'
    ? workout.distance
    : distanceSource === 'manual'
      ? parseLocalizedNumber(manualDistance)
      : distanceFromSteps(selectedSteps);
  const safeDistance = Number.isFinite(selectedDistance) ? selectedDistance : 0;
  const safeSteps = Number.isFinite(selectedSteps) ? selectedSteps : 0;
  const speed = calculateSpeed(safeDistance, duration);
  const calories = estimateCalories(type, duration);
  const statusLabel = {
    ready: 'Başlamaya hazır',
    running: 'Aktivite devam ediyor',
    paused: 'Aktivite duraklatıldı',
    finished: 'Aktivite tamamlandı',
    manual: 'Manuel aktivite kaydı',
  }[workout.status];
  const sensorStatus = useMemo(() => {
    if (type === 'cycle') return 'Bisiklette adım sayılmaz.';
    if (workout.stepSensor) return 'Adım sensörü açık.';
    if (workout.hasStepSensor) return 'Sensör verisi hazır.';
    return 'Sensör yoksa adım sayısını elle ekleyebilirsin.';
  }, [type, workout.stepSensor, workout.hasStepSensor]);

  function resetWorkout() {
    workout.reset();
    setManualSteps('');
    setManualMinutes('');
    setManualDistance('');
    setError(null);
    setNotice(null);
  }

  async function checkAchievements(activityDate) {
    const activities = await getActivities(user.uid);
    const eligible = getEligibleBadges(activities);
    const newBadges = [];
    for (const badge of eligible) {
      if (await createBadgeOnce(user.uid, badge)) newBadges.push(badge.name);
    }

    const stepsToday = activities
      .filter((activity) => activity.date === activityDate)
      .reduce((sum, activity) => sum + (Number(activity.steps) || 0), 0);
    const dailyGoal = Number(profileQuery.data?.dailyGoal) || 8000;
    if (
      activityDate === localDate() &&
      stepsToday >= dailyGoal &&
      profileQuery.data?.reminderEnabled
    ) {
      const key = `fittrack-goal-${user.uid}-${activityDate}`;
      if (!(await AsyncStorage.getItem(key))) {
        const sent = await sendLocalNotification(
          'Günlük hedef tamamlandı!',
          'Bugünkü adım hedefine ulaştın.',
        );
        if (sent) await AsyncStorage.setItem(key, 'true');
      }
    }
    if (newBadges.length > 0 && profileQuery.data?.reminderEnabled) {
      await sendLocalNotification('Yeni rozet kazandın!', newBadges.join(', '));
    }
    return newBadges;
  }

  async function saveWorkout() {
    if (saving || profileQuery.loading) return;
    const validationError = validateActivity({
      type,
      steps: safeSteps,
      duration,
      distance: safeDistance,
    });
    if (!canSave) return setError('Önce aktiviteyi bitir veya manuel kayıt modunu seç.');
    if (validationError) return setError(validationError);
    if (!user?.uid) return setError('Oturum bulunamadı. Yeniden giriş yap.');

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      await createActivity(user.uid, {
        type,
        steps: safeSteps,
        stepSource,
        duration,
        distance: Number(safeDistance.toFixed(3)),
        distanceSource,
        calories,
        speed: Number(speed.toFixed(2)),
        date: workout.date,
        goalAtSave: Number(profileQuery.data?.dailyGoal) || 8000,
        route: workout.hasGPS && !manual ? workout.route : [],
      });

      let newBadges = [];
      let achievementWarning = null;
      try {
        newBadges = await checkAchievements(workout.date);
      } catch (_achievementError) {
        achievementWarning = 'Aktivite kaydedildi ancak rozet ve bildirim kontrolü tamamlanamadı.';
      }
      try {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (_hapticsError) {
        // Haptic feedback is optional and must not affect saved activity data.
      }

      setNotice(
        newBadges.length > 0
          ? `Aktivite kaydedildi. Yeni rozetler: ${newBadges.join(', ')}`
          : 'Aktivite kaydedildi.',
      );
      if (achievementWarning) setError(achievementWarning);
      resetWorkout();
      setNotice(
        newBadges.length > 0
          ? `Aktivite kaydedildi. Yeni rozetler: ${newBadges.join(', ')}`
          : 'Aktivite kaydedildi.',
      );
    } catch (_saveError) {
      setError('Aktivite kaydedilemedi. İnternet bağlantısını ve Firebase ayarlarını kontrol et.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <PageHeader title="Hareket zamanı" subtitle="Aktiviteni başlat veya tamamladığını elle ekle." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {workout.error ? <FeedbackBanner tone="info">{workout.error}</FeedbackBanner> : null}
      {notice ? <FeedbackBanner tone="success">{notice}</FeedbackBanner> : null}

      <SectionHeading title="Aktivite türü" />
      <View className="flex-row gap-2">
        {ACTIVITY_TYPES.map((item) => {
          const selected = type === item.id;
          const disabled = !['ready', 'manual', 'finished'].includes(workout.status) || workout.starting;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected, disabled }}
              disabled={disabled}
              onPress={() => setType(item.id)}
              className={`min-h-20 flex-1 items-center justify-center gap-2 rounded-2xl border px-2 py-3 ${
                selected ? 'border-primary bg-secondary' : 'border-border bg-card'
              } ${disabled ? 'opacity-50' : ''}`}
            >
              <Ionicons name={item.icon} size={23} color={selected ? colors.primary : colors.mutedForeground} />
              <BodyText className="text-center text-sm" style={{ fontFamily: 'Andika_700Bold' }}>
                {item.label}
              </BodyText>
            </Pressable>
          );
        })}
      </View>

      <Card className="rounded-3xl border-border bg-secondary/60 py-0 shadow-none">
        <CardContent className="items-center gap-2 px-4 py-5">
          <BodyText className="text-muted-foreground">Aktif süre</BodyText>
          <Text
            accessibilityLiveRegion="polite"
            className="text-5xl font-bold text-foreground"
            style={{ fontFamily: 'Andika_700Bold', fontVariant: ['tabular-nums'] }}
          >
            {formatDuration(duration)}
          </Text>
          <BodyText className="text-sm text-muted-foreground">{statusLabel}</BodyText>
        </CardContent>
      </Card>

      <View className="flex-row gap-3">
        <MetricCard icon="footsteps-outline" label="Adım" value={formatNumber(safeSteps)} />
        <MetricCard icon="navigate-outline" label="Mesafe" value={`${safeDistance.toFixed(2)} km`} />
      </View>
      <View className="flex-row gap-3">
        <MetricCard icon="flame-outline" label="Tahmini kalori" value={`${calories} kcal`} />
        <MetricCard icon="speedometer-outline" label="Ortalama hız" value={`${speed.toFixed(2)} km/sa`} />
      </View>

      {!manual && workout.status !== 'ready' ? (
        <>
          <RouteMap route={workout.route} />
          <Card className="rounded-2xl border-border py-0 shadow-none">
            <CardContent className="gap-2 px-4 py-4">
              <BodyText style={{ fontFamily: 'Andika_700Bold' }}>Ölçüm kaynakları</BodyText>
              <BodyText className="text-sm">
                GPS: {workout.gpsReady ? 'Rota dinleniyor' : workout.hasGPS ? 'Rota kaydedildi' : 'Kullanılamıyor'}
              </BodyText>
              <BodyText className="text-sm">{sensorStatus}</BodyText>
              <BodyText className="text-xs text-muted-foreground">
                Konum takibi uygulama arka plana geçtiğinde duraklatılır.
              </BodyText>
            </CardContent>
          </Card>
        </>
      ) : null}

      {canSave && (manual || stepSource === 'manual') && type !== 'cycle' ? (
        <FormField
          label="Adım sayısı"
          value={manualSteps}
          onChangeText={setManualSteps}
          keyboardType="number-pad"
          placeholder="Örn. 3000"
          editable={!saving}
        />
      ) : null}
      {manual ? (
        <FormField
          label="Aktivite süresi (dakika)"
          value={manualMinutes}
          onChangeText={setManualMinutes}
          keyboardType="decimal-pad"
          placeholder="Örn. 30"
          editable={!saving}
        />
      ) : null}
      {canSave && distanceSource !== 'gps' ? (
        <FormField
          label="Mesafe (km)"
          value={manualDistance}
          onChangeText={setManualDistance}
          keyboardType="decimal-pad"
          placeholder={type === 'cycle' ? 'Bisiklet mesafesi' : 'Boş bırakırsan adımlardan tahmin edilir'}
          editable={!saving}
        />
      ) : null}
      {canSave ? (
        <BodyText className="text-sm text-muted-foreground">
          Mesafe kaynağı: {distanceSource === 'gps' ? 'GPS ölçümü' : distanceSource === 'manual' ? 'Manuel giriş' : 'Adım tahmini'}
        </BodyText>
      ) : null}

      {workout.status === 'ready' ? (
        <View className="gap-3">
          <ActionButton
            onPress={() => workout.start(type)}
            disabled={workout.starting}
          >
            {workout.starting ? 'Hazırlanıyor...' : 'Aktiviteyi Başlat'}
          </ActionButton>
          <ActionButton variant="outline" onPress={workout.manual} disabled={workout.starting}>
            Manuel Aktivite Ekle
          </ActionButton>
        </View>
      ) : null}
      {workout.status === 'running' ? (
        <View className="gap-3">
          <ActionButton variant="secondary" onPress={workout.pause}>Duraklat</ActionButton>
          <ActionButton variant="destructive" onPress={workout.finish}>Aktiviteyi Bitir</ActionButton>
        </View>
      ) : null}
      {workout.status === 'paused' ? (
        <View className="gap-3">
          <ActionButton onPress={() => workout.start(type)} disabled={workout.starting}>
            {workout.starting ? 'Hazırlanıyor...' : 'Devam Et'}
          </ActionButton>
          <ActionButton variant="destructive" onPress={workout.finish} disabled={workout.starting}>
            Aktiviteyi Bitir
          </ActionButton>
        </View>
      ) : null}
      {canSave ? (
        <View className="gap-3">
          <ActionButton onPress={saveWorkout} disabled={saving || profileQuery.loading}>
            {saving ? 'Kaydediliyor...' : 'Aktiviteyi Kaydet'}
          </ActionButton>
          <ActionButton variant="outline" onPress={resetWorkout} disabled={saving}>
            İptal / Sıfırla
          </ActionButton>
        </View>
      ) : null}
    </Screen>
  );
}

function FormField({ label, ...props }) {
  return (
    <View className="gap-2">
      <Label className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>{label}</Label>
      <Input accessibilityLabel={label} className="h-12 rounded-xl" {...props} />
    </View>
  );
}

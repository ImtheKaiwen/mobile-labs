import { useMemo } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GoalProgress } from '../../components/GoalProgress';
import { MetricCard } from '../../components/MetricCard';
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
import { Text } from '../../components/ui/text';
import { useAuth } from '../../context/AuthContext';
import { chartColors, themeColors } from '../../constants/theme';
import { useThemePreference } from '../../context/ThemeContext';
import { useActivities, useBadges, useProfile } from '../../hooks/useFitTrack';
import { formatNumber, localDate, sumActivities } from '../../utils/calculations';

export default function DashboardScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const chart = chartColors[resolvedScheme];
  const activitiesQuery = useActivities();
  const profileQuery = useProfile();
  const badgesQuery = useBadges();
  const activities = activitiesQuery.data;
  const profile = profileQuery.data;
  const todayActivities = useMemo(
    () => activities.filter((activity) => activity.date === localDate()),
    [activities],
  );
  const totals = useMemo(() => sumActivities(todayActivities), [todayActivities]);
  const goal = Number(profile?.dailyGoal) || 8000;
  const remaining = Math.max(0, goal - totals.steps);
  const name = profile?.name || user?.displayName || 'Sporcu';
  const loading = activitiesQuery.loading || profileQuery.loading || badgesQuery.loading;
  const errors = [activitiesQuery.error, profileQuery.error, badgesQuery.error].filter(Boolean);

  if (loading) {
    return (
      <Screen>
        <PageHeader title="FitTrack" />
        <EmptyState title="Veriler yükleniyor" description="Hesap bilgilerin hazırlanıyor." />
      </Screen>
    );
  }

  return (
    <Screen>
      <PageHeader
        title={`Merhaba, ${name}!`}
        subtitle="Bugünkü hareketini tek bakışta gör."
        right={(
          <View className="h-12 w-12 items-center justify-center rounded-full bg-secondary">
            <Ionicons name="footsteps-outline" size={23} color={colors.primary} />
          </View>
        )}
      />
      {errors.map((error) => (
        <FeedbackBanner key={error}>Bazı veriler yüklenemedi: {error}</FeedbackBanner>
      ))}

      <Card className="rounded-3xl border-border bg-secondary/60 py-0 shadow-none">
        <CardContent className="items-center gap-1 px-4 py-4">
          <GoalProgress steps={totals.steps} goal={goal} />
          <BodyText className="text-center font-semibold" style={{ fontFamily: 'Andika_700Bold' }}>
            {remaining === 0
              ? 'Günlük hedef tamamlandı!'
              : `Hedefine ${formatNumber(remaining)} adım kaldı.`}
          </BodyText>
        </CardContent>
      </Card>

      <View className="flex-row gap-3">
        <MetricCard icon="navigate-outline" label="Mesafe" value={`${totals.distance.toFixed(2)} km`} />
        <MetricCard icon="flame-outline" label="Tahmini kalori" value={`${totals.calories} kcal`} iconColor={chart.distance} />
      </View>
      <View className="flex-row gap-3">
        <MetricCard icon="time-outline" label="Aktif süre" value={`${Math.round(totals.duration / 60)} dk`} iconColor={chart.duration} />
        <MetricCard icon="trophy-outline" label="Rozet" value={`${badgesQuery.data.length} / 6`} iconColor={chart.distance} />
      </View>

      <SectionHeading title="Bugünkü kayıtlar" />
      {todayActivities.length === 0 ? (
        <EmptyState
          title="Bugün henüz aktivite yok"
          description="Hareketini takip et veya tamamladığın bir aktiviteyi elle ekle."
        />
      ) : (
        <Card className="rounded-2xl border-border py-0 shadow-none">
          <CardContent className="gap-3 px-4 py-4">
            {todayActivities.slice(0, 3).map((activity) => (
              <View key={activity.id} className="flex-row items-center justify-between gap-3">
                <View className="flex-1 gap-1">
                  <BodyText style={{ fontFamily: 'Andika_700Bold' }}>
                    {activityTypeName(activity.type)}
                  </BodyText>
                  <BodyText className="text-sm text-muted-foreground">
                    {formatNumber(activity.steps)} adım · {Number(activity.distance || 0).toFixed(2)} km
                  </BodyText>
                </View>
                <Text className="text-sm text-muted-foreground">
                  {Math.round((activity.duration || 0) / 60)} dk
                </Text>
              </View>
            ))}
            {todayActivities.length > 3 ? (
              <BodyText className="text-sm text-muted-foreground">
                + {todayActivities.length - 3} kayıt daha
              </BodyText>
            ) : null}
          </CardContent>
        </Card>
      )}

      <ActionButton onPress={() => router.navigate('/activity')}>
        + Yeni Aktivite
      </ActionButton>

      <View className="gap-3">
        <SectionHeading title="Daha fazlası" />
        <ActionButton variant="outline" onPress={() => router.navigate('/stats')}>
          İstatistiklerim
        </ActionButton>
        <ActionButton variant="outline" onPress={() => router.navigate('/sensors')}>
          Cihaz Sensörleri
        </ActionButton>
        <ActionButton variant="outline" onPress={() => router.navigate('/records')}>
          Kişisel Rekorlar
        </ActionButton>
      </View>
    </Screen>
  );
}

function activityTypeName(type) {
  return { walk: 'Yürüyüş', run: 'Koşu', cycle: 'Bisiklet' }[type] || 'Aktivite';
}

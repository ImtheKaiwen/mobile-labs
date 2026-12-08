import { useMemo } from 'react';
import { useRouter } from 'expo-router';
import { MetricCard } from '../../components/MetricCard';
import {
  ActionButton,
  BodyText,
  EmptyState,
  FeedbackBanner,
  PageHeader,
  Screen,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { useActivities } from '../../hooks/useFitTrack';
import { formatDuration, formatNumber, getConsecutiveActivityDays, sumActivities } from '../../utils/calculations';

export default function PersonalRecordsScreen() {
  const router = useRouter();
  const { data: activities, loading, error } = useActivities();
  const records = useMemo(() => {
    const totalsByDate = new Map();
    for (const activity of activities) {
      totalsByDate.set(
        activity.date,
        (totalsByDate.get(activity.date) || 0) + (Number(activity.steps) || 0),
      );
    }
    return {
      longest: activities.reduce(
        (best, activity) => activity.duration > best.duration ? activity : best,
        { duration: 0 },
      ),
      farthest: activities.reduce(
        (best, activity) => activity.distance > best.distance ? activity : best,
        { distance: 0 },
      ),
      bestDay: [...totalsByDate.entries()].reduce(
        (best, [date, steps]) => steps > best.steps ? { date, steps } : best,
        { date: '—', steps: 0 },
      ),
      streak: getConsecutiveActivityDays(activities),
      total: sumActivities(activities),
    };
  }, [activities]);

  return (
    <Screen>
      <PageHeader title="Kişisel rekorlar" subtitle="En güçlü kayıtların ve uzun aktivite serin." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {loading ? (
        <EmptyState title="Rekorlar yükleniyor" description="Aktivite kayıtların hazırlanıyor." />
      ) : activities.length === 0 ? (
        <EmptyState title="Henüz rekor yok" description="İlk aktiviteni kaydettiğinde rekorların burada görünür." />
      ) : (
        <>
          <Card className="rounded-2xl border-border py-0 shadow-none">
            <CardContent className="gap-3 px-4 py-4">
              <BodyText style={{ fontFamily: 'Andika_700Bold' }}>En uzun aktivite</BodyText>
              <BodyText className="text-2xl">{formatDuration(records.longest.duration)}</BodyText>
              <BodyText className="text-sm text-muted-foreground">
                {activityName(records.longest.type)} · {records.longest.date}
              </BodyText>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border py-0 shadow-none">
            <CardContent className="gap-3 px-4 py-4">
              <BodyText style={{ fontFamily: 'Andika_700Bold' }}>En uzun mesafe</BodyText>
              <BodyText className="text-2xl">{Number(records.farthest.distance).toFixed(2)} km</BodyText>
              <BodyText className="text-sm text-muted-foreground">
                {activityName(records.farthest.type)} · {records.farthest.date}
              </BodyText>
            </CardContent>
          </Card>
          <MetricCard
            icon="footsteps-outline"
            label="En yüksek günlük adım"
            value={formatNumber(records.bestDay.steps)}
            detail={records.bestDay.date}
          />
          <MetricCard
            icon="flame-outline"
            label="En uzun aktivite serisi"
            value={`${records.streak} gün`}
            detail="Ardışık takvim günlerinde kayıt"
          />
          <MetricCard
            icon="navigate-outline"
            label="Toplam mesafe"
            value={`${records.total.distance.toFixed(2)} km`}
          />
        </>
      )}
      <ActionButton variant="outline" onPress={() => router.back()}>Geri Dön</ActionButton>
    </Screen>
  );
}

function activityName(type) {
  return { walk: 'Yürüyüş', run: 'Koşu', cycle: 'Bisiklet' }[type] || 'Aktivite';
}

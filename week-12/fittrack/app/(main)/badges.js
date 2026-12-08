import { useMemo } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BADGES } from '../../constants/badges';
import { chartColors } from '../../constants/theme';
import {
  BodyText,
  EmptyState,
  FeedbackBanner,
  PageHeader,
  Screen,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { useThemePreference } from '../../context/ThemeContext';
import { useActivities, useBadges } from '../../hooks/useFitTrack';
import { getEligibleBadges } from '../../utils/calculations';

export default function BadgesScreen() {
  const activityQuery = useActivities();
  const badgeQuery = useBadges();
  const { resolvedScheme } = useThemePreference();
  const chart = chartColors[resolvedScheme];
  const earnedIds = useMemo(
    () => new Set(badgeQuery.data.map((badge) => badge.id)),
    [badgeQuery.data],
  );
  const eligibleIds = useMemo(
    () => new Set(getEligibleBadges(activityQuery.data).map((badge) => badge.id)),
    [activityQuery.data],
  );
  const loading = activityQuery.loading || badgeQuery.loading;

  return (
    <Screen>
      <PageHeader title="Başarı rozetleri" subtitle="Aktivite yolculuğunda kazandıkların." />
      {activityQuery.error || badgeQuery.error ? (
        <FeedbackBanner>{activityQuery.error || badgeQuery.error}</FeedbackBanner>
      ) : null}
      {loading ? (
        <EmptyState title="Rozetler yükleniyor" description="Başarıların kontrol ediliyor." />
      ) : badgeQuery.data.length === 0 ? (
        <EmptyState title="İlk rozetini keşfet" description="Bir aktivite kaydet; ilerlemen burada görünmeye başlasın." />
      ) : null}
      <BodyText className="text-sm text-muted-foreground">
        {badgeQuery.data.length} / {BADGES.length} rozet kazanıldı
      </BodyText>
      {BADGES.map((badge) => {
        const earned = earnedIds.has(badge.id);
        const ready = eligibleIds.has(badge.id);
        return (
          <Card
            key={badge.id}
            className={`rounded-2xl border-border py-0 shadow-none ${earned ? 'bg-secondary/50' : ''}`}
          >
            <CardContent className="flex-row items-center gap-4 px-4 py-4">
              <View
                className={`h-12 w-12 items-center justify-center rounded-full ${
                  earned ? 'bg-secondary' : 'bg-muted'
                }`}
              >
                <Ionicons
                  name={badge.icon}
                  size={24}
                  color={earned ? chart.steps : chart.locked}
                  accessible={false}
                />
              </View>
              <View className="flex-1 gap-1">
                <BodyText style={{ fontFamily: 'Andika_700Bold' }}>{badge.name}</BodyText>
                <BodyText className="text-sm text-muted-foreground">{badge.description}</BodyText>
                <BodyText className={`text-xs ${earned ? 'text-primary' : 'text-muted-foreground'}`}>
                  {earned
                    ? `Kazanıldı${badge.earnedAt?.toDate ? ` · ${badge.earnedAt.toDate().toLocaleDateString('tr-TR')}` : ''}`
                    : ready
                      ? 'Koşul tamamlandı · Yeni aktivite kaydı bekleniyor'
                      : 'Henüz kazanılmadı'}
                </BodyText>
              </View>
            </CardContent>
          </Card>
        );
      })}
    </Screen>
  );
}

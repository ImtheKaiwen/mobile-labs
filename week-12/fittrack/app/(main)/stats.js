import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';
import { chartColors, themeColors } from '../../constants/theme';
import { MetricCard } from '../../components/MetricCard';
import {
  BodyText,
  EmptyState,
  FeedbackBanner,
  PageHeader,
  Screen,
  SectionHeading,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Text } from '../../components/ui/text';
import { useThemePreference } from '../../context/ThemeContext';
import { useActivities } from '../../hooks/useFitTrack';
import { formatNumber, localDate, sumActivities } from '../../utils/calculations';

const PERIOD_OPTIONS = [
  { label: 'Bugün', days: 1 },
  { label: '7 gün', days: 7 },
  { label: '30 gün', days: 30 },
];

export default function StatsScreen() {
  const [days, setDays] = useState(7);
  const { data: activities, loading, error } = useActivities();
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const chart = chartColors[resolvedScheme];

  const dates = useMemo(() => {
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    return Array.from({ length: days }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - days + index + 1);
      return localDate(date);
    });
  }, [days]);
  const selected = useMemo(
    () => activities.filter((activity) => dates.includes(activity.date)),
    [activities, dates],
  );
  const totals = useMemo(() => sumActivities(selected), [selected]);
  const daily = useMemo(
    () => dates.map((date) => ({
      date,
      steps: sumActivities(selected.filter((activity) => activity.date === date)).steps,
    })),
    [dates, selected],
  );
  const maxSteps = Math.max(1, ...daily.map((item) => item.steps));
  const barWidth = 284 / days;
  const activityCounts = [
    { type: 'Yürüyüş', color: chart.steps },
    { type: 'Koşu', color: chart.distance },
    { type: 'Bisiklet', color: chart.duration },
  ].map((item) => ({
    ...item,
    count: selected.filter((activity) => activity.type === activityTypeId(item.type)).length,
  }));
  const mostActiveDay = daily.reduce(
    (best, item) => item.steps > best.steps ? item : best,
    { date: '—', steps: 0 },
  );

  return (
    <Screen>
      <PageHeader title="İstatistiklerim" subtitle="Kaydedilmiş aktivitelerinin özeti." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      <View className="flex-row gap-2">
        {PERIOD_OPTIONS.map((period) => {
          const selectedPeriod = period.days === days;
          return (
            <PressablePeriod
              key={period.days}
              label={period.label}
              selected={selectedPeriod}
              onPress={() => setDays(period.days)}
            />
          );
        })}
      </View>
      <BodyText className="text-sm text-muted-foreground">
        {dates[0]} — {dates[dates.length - 1]}
      </BodyText>

      {loading ? (
        <EmptyState title="İstatistikler yükleniyor" description="Aktivite kayıtların hazırlanıyor." />
      ) : selected.length === 0 ? (
        <EmptyState title="Bu dönemde aktivite yok" description="Aktivite kaydettikçe ilerlemen burada görünür." />
      ) : (
        <>
          <View className="flex-row gap-3">
            <MetricCard icon="footsteps-outline" label="Toplam adım" value={formatNumber(totals.steps)} />
            <MetricCard icon="navigate-outline" label="Mesafe" value={`${totals.distance.toFixed(2)} km`} />
          </View>
          <View className="flex-row gap-3">
            <MetricCard icon="time-outline" label="Aktif süre" value={`${Math.round(totals.duration / 60)} dk`} />
            <MetricCard icon="flame-outline" label="Tahmini kalori" value={`${totals.calories} kcal`} />
          </View>
          <Card className="rounded-2xl border-border py-0 shadow-none">
            <CardContent className="gap-4 px-4 py-4">
              <SectionHeading title="Günlere göre adım" />
              <Svg
                width="100%"
                height={184}
                viewBox="0 0 300 180"
                accessible
                accessibilityLabel="Seçilen döneme göre günlük adım grafiği"
              >
                {[30, 70, 110, 150].map((y) => (
                  <Line
                    key={y}
                    x1="8"
                    x2="292"
                    y1={y}
                    y2={y}
                    stroke={colors.border}
                    strokeDasharray="3 5"
                  />
                ))}
                {daily.map((item, index) => {
                  const height = (item.steps / maxSteps) * 112;
                  const x = index * barWidth + barWidth * 0.15;
                  const showLabel = days <= 7 || index % 5 === 0 || index === daily.length - 1;
                  return (
                    <G key={item.date}>
                      <Rect
                        x={x}
                        y={145 - height}
                        width={Math.max(3, barWidth * 0.7)}
                        height={height}
                        rx="3"
                        fill={chart.steps}
                      />
                      {showLabel ? (
                        <SvgText
                          x={index * barWidth + barWidth / 2}
                          y="168"
                          fontSize="10"
                          fill={colors.foreground}
                          textAnchor="middle"
                        >
                          {item.date.slice(8)}
                        </SvgText>
                      ) : null}
                    </G>
                  );
                })}
              </Svg>
              <BodyText className="text-xs text-muted-foreground">
                Grafik yalnızca FitTrack kayıtlı adımlarını gösterir; renk ve sayısal toplam birlikte sunulur.
              </BodyText>
              <BodyText>
                En hareketli gün: {mostActiveDay.date} · {formatNumber(mostActiveDay.steps)} adım
              </BodyText>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border py-0 shadow-none">
            <CardContent className="gap-4 px-4 py-4">
              <SectionHeading title="Aktivite dağılımı" />
              <BodyText className="text-sm text-muted-foreground">{selected.length} aktivite</BodyText>
              {activityCounts.map((item) => {
                const percent = selected.length === 0 ? 0 : (item.count / selected.length) * 100;
                return (
                  <View key={item.type} className="gap-2">
                    <View className="flex-row items-center justify-between gap-2">
                      <BodyText className="text-sm">{item.type}</BodyText>
                      <BodyText className="text-sm">
                        {item.count} · %{Math.round(percent)}
                      </BodyText>
                    </View>
                    <View
                      accessible
                      accessibilityRole="progressbar"
                      accessibilityLabel={`${item.type} payı`}
                      accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }}
                      className="h-3 overflow-hidden rounded-full bg-muted"
                    >
                      <View style={{ width: `${percent}%`, backgroundColor: item.color }} className="h-full rounded-full" />
                    </View>
                  </View>
                );
              })}
            </CardContent>
          </Card>
        </>
      )}
    </Screen>
  );
}

function PressablePeriod({ label, selected, onPress }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      className={`min-h-12 flex-1 items-center justify-center rounded-xl border ${
        selected ? 'border-primary bg-primary' : 'border-border bg-card'
      }`}
    >
      <Text
        className={`text-sm ${selected ? 'text-primary-foreground' : 'text-foreground'}`}
        style={{ fontFamily: 'Andika_700Bold' }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function activityTypeId(label) {
  return { 'Yürüyüş': 'walk', 'Koşu': 'run', 'Bisiklet': 'cycle' }[label];
}

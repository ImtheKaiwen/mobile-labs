import { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Line, Polyline } from 'react-native-svg';
import { useThemePreference } from '../context/ThemeContext';
import { themeColors } from '../constants/theme';
import { Card, CardContent } from './ui/card';
import { BodyText } from './Screen';

export default function RouteMap({ route = [] }) {
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const segments = useMemo(() => {
    const grouped = new Map();
    for (const point of route) {
      const points = grouped.get(point.segment || 1) || [];
      points.push(point);
      grouped.set(point.segment || 1, points);
    }
    const points = [...grouped.values()].flat();
    const latitudes = points.map((point) => point.latitude);
    const longitudes = points.map((point) => point.longitude);
    const minLat = Math.min(...latitudes);
    const maxLat = Math.max(...latitudes);
    const minLon = Math.min(...longitudes);
    const maxLon = Math.max(...longitudes);
    const project = (point) => {
      const x = 20 + ((point.longitude - minLon) / Math.max(maxLon - minLon, 0.00001)) * 260;
      const y = 130 - ((point.latitude - minLat) / Math.max(maxLat - minLat, 0.00001)) * 100;
      return `${x},${y}`;
    };
    return [...grouped.entries()].map(([id, values]) => ({
      id,
      points: values.map(project).join(' '),
      first: project(values[0]).split(',').map(Number),
      last: project(values[values.length - 1]).split(',').map(Number),
    }));
  }, [route]);

  if (route.length === 0) {
    return (
      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-1 px-4 py-4">
          <BodyText style={{ fontFamily: 'Andika_700Bold' }}>GPS rotası</BodyText>
          <BodyText className="text-sm text-muted-foreground">
            Konum alındığında rota burada görünür. İzin verilmezse mesafeyi elle girebilirsin.
          </BodyText>
        </CardContent>
      </Card>
    );
  }

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Şematik rota görünümü, ${route.length} konum noktası`}
      className="overflow-hidden rounded-2xl border border-border bg-card p-3"
    >
      <Svg width="100%" height={150} viewBox="0 0 300 150">
        <Line x1="20" y1="25" x2="280" y2="25" stroke={colors.border} strokeDasharray="3 7" />
        <Line x1="20" y1="75" x2="280" y2="75" stroke={colors.border} strokeDasharray="3 7" />
        <Line x1="20" y1="125" x2="280" y2="125" stroke={colors.border} strokeDasharray="3 7" />
        {segments.map((segment) => (
          <G key={segment.id}>
            <Polyline points={segment.points} stroke={colors.primary} strokeWidth={4} fill="none" />
            <Circle cx={segment.first[0]} cy={segment.first[1]} r={5} fill={colors.primary} />
            <Circle cx={segment.last[0]} cy={segment.last[1]} r={5} fill={colors.accent} />
          </G>
        ))}
      </Svg>
      <BodyText className="px-1 text-xs text-muted-foreground">
        Web önizlemesinde gösterilen şematik rotadır; gerçek harita mobil cihazda açılır.
      </BodyText>
    </View>
  );
}

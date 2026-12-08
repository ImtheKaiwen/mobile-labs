import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useThemePreference } from '../context/ThemeContext';
import { chartColors, themeColors } from '../constants/theme';
import { Card, CardContent } from './ui/card';
import { BodyText } from './Screen';

export default function RouteMap({ route = [] }) {
  const mapRef = useRef(null);
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const chart = chartColors[resolvedScheme];
  const segments = useMemo(() => {
    const groups = new Map();
    for (const point of route) {
      const key = point.segment || 1;
      const points = groups.get(key) || [];
      points.push({ latitude: point.latitude, longitude: point.longitude });
      groups.set(key, points);
    }
    return [...groups.entries()];
  }, [route]);

  useEffect(() => {
    if (route.length > 1) {
      mapRef.current?.fitToCoordinates(route, {
        edgePadding: { top: 36, right: 36, bottom: 36, left: 36 },
        animated: false,
      });
    }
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
    <View className="overflow-hidden rounded-2xl border border-border">
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: route[0].latitude,
          longitude: route[0].longitude,
          latitudeDelta: 0.006,
          longitudeDelta: 0.006,
        }}
        accessibilityLabel="Kaydedilmiş aktivite rotası"
      >
        {segments.map(([id, points]) => (
          <Polyline
            key={id}
            coordinates={points}
            strokeColor={colors.primary}
            strokeWidth={5}
          />
        ))}
        <Marker coordinate={route[0]} title="Başlangıç" pinColor={colors.primary} />
        {route.length > 1 ? (
          <Marker coordinate={route[route.length - 1]} title="Son konum" pinColor={chart.distance} />
        ) : null}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: 260,
  },
});

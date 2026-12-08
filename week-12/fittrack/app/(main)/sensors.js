import { useCallback, useEffect, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Accelerometer, Gyroscope } from 'expo-sensors';
import Svg, { Line, Polyline } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { chartColors, themeColors } from '../../constants/theme';
import { MetricCard } from '../../components/MetricCard';
import {
  ActionButton,
  BodyText,
  FeedbackBanner,
  PageHeader,
  Screen,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Text } from '../../components/ui/text';
import { useThemePreference } from '../../context/ThemeContext';

const MAX_SAMPLES = 40;
const AXES = [
  { id: 'x', label: 'X', colorToken: 'steps', dash: undefined },
  { id: 'y', label: 'Y', colorToken: 'distance', dash: '6 3' },
  { id: 'z', label: 'Z', colorToken: 'duration', dash: '2 3' },
];

export default function SensorsScreen() {
  const [sensorType, setSensorType] = useState('accelerometer');
  const [active, setActive] = useState(false);
  const [available, setAvailable] = useState(null);
  const [data, setData] = useState({ x: 0, y: 0, z: 0 });
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const series = AXES.map((axis) => ({ ...axis, color: chartColors[resolvedScheme][axis.colorToken] }));

  useFocusEffect(
    useCallback(() => () => setActive(false), []),
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') setActive(false);
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    let subscription = null;
    const selectedSensor = sensorType === 'accelerometer' ? Accelerometer : Gyroscope;

    async function startSensor() {
      try {
        const supported = await selectedSensor.isAvailableAsync();
        if (cancelled) return;
        setAvailable(supported);
        if (!supported) {
          setError('Bu cihaz seçili sensörü desteklemiyor.');
          setActive(false);
          return;
        }
        selectedSensor.setUpdateInterval(200);
        subscription = selectedSensor.addListener((measurement) => {
          if (cancelled) return;
          setData(measurement);
          setHistory((previous) => [...previous, measurement].slice(-MAX_SAMPLES));
        });
        setError(null);
      } catch (_sensorError) {
        if (!cancelled) {
          setError('Sensör başlatılamadı. Cihaz desteğini ve izinleri kontrol et.');
          setActive(false);
        }
      }
    }

    startSensor();
    return () => {
      cancelled = true;
      subscription?.remove();
    };
  }, [active, sensorType]);

  const magnitude = Math.hypot(data.x, data.y, data.z);
  const unit = sensorType === 'accelerometer' ? 'g' : 'rad/s';
  const scale = Math.max(
    sensorType === 'accelerometer' ? 2 : 1,
    ...history.flatMap((sample) => [Math.abs(sample.x), Math.abs(sample.y), Math.abs(sample.z)]),
  );
  const selectSensor = (next) => {
    setActive(false);
    setSensorType(next);
    setAvailable(null);
    setHistory([]);
    setData({ x: 0, y: 0, z: 0 });
    setError(null);
  };
  const pointsForAxis = (axis) => history
    .map((sample, index) => `${index * 300 / (MAX_SAMPLES - 1)},${75 - (sample[axis] / scale) * 65}`)
    .join(' ');

  return (
    <Screen>
      <PageHeader title="Hareketini keşfet" subtitle="Sensör ölçümlerini cihazında canlı incele." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      <View className="gap-3">
        <SensorChoice
          label="İvmeölçer · Accelerometer"
          selected={sensorType === 'accelerometer'}
          onPress={() => selectSensor('accelerometer')}
        />
        <SensorChoice
          label="Jiroskop · Gyroscope"
          selected={sensorType === 'gyroscope'}
          onPress={() => selectSensor('gyroscope')}
        />
      </View>

      <View className="flex-row gap-2">
        {series.map((axis) => (
          <MetricCard
            key={axis.id}
            label={`${axis.label} ekseni`}
            value={Number(data[axis.id]).toFixed(2)}
            detail={unit}
            icon="pulse-outline"
            iconColor={axis.color}
          />
        ))}
      </View>

      <Card className="rounded-2xl border-border py-0 shadow-none">
        <CardContent className="gap-3 px-4 py-4">
          <BodyText style={{ fontFamily: 'Andika_700Bold' }}>Son 40 ölçüm</BodyText>
          <Svg
            width="100%"
            height={170}
            viewBox="0 0 300 150"
            accessible
            accessibilityLabel={`${sensorType} son ${history.length} ölçüm grafiği`}
          >
            {[10, 45, 75, 105, 140].map((y) => (
              <Line
                key={y}
                x1="0"
                x2="300"
                y1={y}
                y2={y}
                stroke={colors.border}
                strokeDasharray="3 5"
              />
            ))}
            {series.map((axis) => (
              <Polyline
                key={axis.id}
                points={pointsForAxis(axis.id)}
                stroke={axis.color}
                strokeWidth={2.5}
                strokeDasharray={axis.dash}
                fill="none"
              />
            ))}
          </Svg>
          <View className="flex-row flex-wrap gap-x-4 gap-y-2">
            {AXES.map((axis) => (
              <View key={axis.id} className="flex-row items-center gap-2">
                <View style={{ backgroundColor: axis.color }} className="h-2.5 w-2.5 rounded-full" />
                <BodyText className="text-sm">{axis.label} ekseni</BodyText>
              </View>
            ))}
          </View>
          <BodyText className="text-xs text-muted-foreground">
            Örnekleme aralığı: 200 ms · Grafik: ±{scale.toFixed(2)} {unit}
          </BodyText>
        </CardContent>
      </Card>

      <MetricCard
        icon="move-outline"
        label="Vektör büyüklüğü"
        value={`${magnitude.toFixed(2)} ${unit}`}
      />
      {available === false ? (
        <FeedbackBanner tone="info">Ham sensör verileri cihazdan ayrılmaz ve bulut veritabanına gönderilmez.</FeedbackBanner>
      ) : (
        <ActionButton
          onPress={() => {
            if (!active) {
              setHistory([]);
              setError(null);
            }
            setActive((previous) => !previous);
          }}
          variant={active ? 'destructive' : 'default'}
        >
          {active ? 'Sensörü Durdur' : 'Sensörü Başlat'}
        </ActionButton>
      )}
      <BodyText className="text-sm text-muted-foreground">
        Eksen etiketleri ve farklı çizgi biçimleri, grafiği yalnızca renge bağlı kalmadan okumayı sağlar.
      </BodyText>
    </Screen>
  );
}

function SensorChoice({ label, selected, onPress }) {
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      className={`min-h-12 flex-row items-center justify-between rounded-xl border px-4 ${
        selected ? 'border-primary bg-secondary' : 'border-border bg-card'
      }`}
    >
      <Text className="text-sm text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
        {label}
      </Text>
      <Ionicons
        name={selected ? 'checkmark-circle' : 'ellipse-outline'}
        size={21}
        color={selected ? colors.primary : colors.mutedForeground}
      />
    </Pressable>
  );
}

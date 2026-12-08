import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useThemePreference } from '../context/ThemeContext';
import { themeColors } from '../constants/theme';
import { formatNumber } from '../utils/calculations';
import { Text } from './ui/text';

export function GoalProgress({ steps, goal }) {
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const size = 218;
  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.max(0, Number(steps) || 0) / Math.max(1, Number(goal) || 1);
  const progress = Math.min(ratio, 1);
  const percentage = Math.round(ratio * 100);
  const center = size / 2;

  return (
    <View
      className="items-center justify-center"
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Günlük adım hedefi: ${formatNumber(steps)} / ${formatNumber(goal)}, yüzde ${percentage}`}
      accessibilityValue={{ min: 0, max: 100, now: Math.min(percentage, 100) }}
    >
      <Svg width={size} height={size} accessibilityElementsHidden>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.muted}
          strokeWidth={15}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={colors.accent}
          strokeWidth={15}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - progress)}
          transform={`rotate(-90 ${center} ${center})`}
          fill="none"
        />
      </Svg>
      <View className="absolute items-center gap-1">
        <Text className="text-sm text-muted-foreground" style={{ fontFamily: 'Andika_400Regular' }}>
          Bugünkü adımlar
        </Text>
        <Text className="text-3xl font-bold text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
          {formatNumber(steps)}
        </Text>
        <Text className="text-sm text-muted-foreground" style={{ fontFamily: 'Andika_400Regular' }}>
          / {formatNumber(goal)}
        </Text>
        <Text className="text-sm font-bold text-primary" style={{ fontFamily: 'Andika_700Bold' }}>
          %{percentage}
        </Text>
      </View>
    </View>
  );
}

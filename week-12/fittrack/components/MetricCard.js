import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, CardContent } from './ui/card';
import { Text } from './ui/text';
import { chartColors } from '../constants/theme';
import { useThemePreference } from '../context/ThemeContext';

export function MetricCard({ icon, label, value, detail, iconColor }) {
  const { resolvedScheme } = useThemePreference();
  const resolvedIconColor = iconColor || chartColors[resolvedScheme].steps;

  return (
    <Card className="flex-1 rounded-2xl border-border py-0 shadow-none">
      <CardContent className="gap-3 px-4 py-4">
        <View className="flex-row items-center justify-between gap-2">
          <Text className="flex-1 text-sm text-muted-foreground" style={{ fontFamily: 'Andika_400Regular' }}>
            {label}
          </Text>
          <Ionicons name={icon} size={20} color={resolvedIconColor} accessible={false} />
        </View>
        <Text className="text-2xl font-semibold text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
          {value}
        </Text>
        {detail ? (
          <Text className="text-xs leading-5 text-muted-foreground" style={{ fontFamily: 'Andika_400Regular' }}>
            {detail}
          </Text>
        ) : null}
      </CardContent>
    </Card>
  );
}

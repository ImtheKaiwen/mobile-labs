import { useMemo, useState } from 'react';
import { Alert, Pressable, Share, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ACTIVITY_TYPES } from '../../constants/activityTypes';
import RouteMap from '../../components/RouteMap';
import {
  ActionButton,
  BodyText,
  EmptyState,
  FeedbackBanner,
  PageHeader,
  Screen,
} from '../../components/Screen';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Text } from '../../components/ui/text';
import { useAuth } from '../../context/AuthContext';
import { useThemePreference } from '../../context/ThemeContext';
import { themeColors } from '../../constants/theme';
import { useActivities } from '../../hooks/useFitTrack';
import {
  createBadgeOnce,
  deleteActivity,
  getActivities,
  updateActivity,
} from '../../services/firestoreService';
import { sendLocalNotification } from '../../services/notificationService';
import {
  calculateSpeed,
  distanceFromSteps,
  estimateCalories,
  formatDuration,
  formatNumber,
  getEligibleBadges,
  parseLocalizedNumber,
  validateActivity,
} from '../../utils/calculations';

const FILTERS = [
  { id: 'all', label: 'Tümü' },
  ...ACTIVITY_TYPES,
];

export default function HistoryScreen() {
  const { user } = useAuth();
  const { resolvedScheme } = useThemePreference();
  const colors = themeColors[resolvedScheme];
  const { data: activities, loading, error } = useActivities();
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);
  const [editing, setEditing] = useState(null);
  const [stepsText, setStepsText] = useState('');
  const [minutesText, setMinutesText] = useState('');
  const [distanceText, setDistanceText] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageTone, setMessageTone] = useState('success');

  const filtered = useMemo(
    () => activities.filter((activity) => filter === 'all' || activity.type === filter),
    [activities, filter],
  );

  function beginEdit(activity) {
    setEditing(activity);
    setStepsText(String(activity.steps || 0));
    setMinutesText(String((activity.duration || 0) / 60));
    setDistanceText(String(activity.distance || 0));
    setMessage(null);
  }

  async function saveEdit() {
    if (!editing || busy) return;
    const steps = editing.type === 'cycle' ? 0 : parseLocalizedNumber(stepsText);
    const duration = Math.round(parseLocalizedNumber(minutesText) * 60);
    const distance = editing.distanceSource === 'gps'
      ? Number(editing.distance) || 0
      : editing.distanceSource === 'step_estimate'
        ? distanceFromSteps(steps)
        : parseLocalizedNumber(distanceText);
    const validationError = validateActivity({
      type: editing.type,
      steps,
      duration,
      distance,
    });
    if (validationError) {
      setMessage(validationError);
      setMessageTone('error');
      return;
    }

    setBusy(true);
    setMessage(null);
    try {
      await updateActivity(user.uid, editing.id, {
        steps,
        stepSource: editing.type === 'cycle'
          ? 'none'
          : steps !== Number(editing.steps || 0)
            ? 'manual'
            : editing.stepSource || 'manual',
        duration,
        distance: Number(distance.toFixed(3)),
        calories: estimateCalories(editing.type, duration),
        speed: Number(calculateSpeed(distance, duration).toFixed(2)),
      });
      setEditing(null);
      setMessage('Aktivite güncellendi.');
      setMessageTone('success');

      try {
        const allActivities = await getActivities(user.uid);
        const earned = [];
        for (const badge of getEligibleBadges(allActivities)) {
          if (await createBadgeOnce(user.uid, badge)) earned.push(badge.name);
        }
        if (earned.length > 0) {
          setMessage(`Aktivite güncellendi. Yeni rozetler: ${earned.join(', ')}`);
          await sendLocalNotification('Yeni rozet kazandın!', earned.join(', '));
        }
      } catch (_badgeError) {
        setMessage('Aktivite güncellendi ancak rozet kontrolü tamamlanamadı.');
      }
    } catch (_updateError) {
      setMessage('Aktivite güncellenemedi. Bağlantını kontrol et.');
      setMessageTone('error');
    } finally {
      setBusy(false);
    }
  }

  function confirmDelete(activity) {
    Alert.alert(
      'Aktiviteyi sil?',
      'Bu kayıt kalıcı olarak silinir. Daha önce kazanılan rozetler korunur.',
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            setBusy(true);
            try {
              await deleteActivity(user.uid, activity.id);
              setMessage('Aktivite silindi.');
              setMessageTone('success');
              if (editing?.id === activity.id) setEditing(null);
            } catch (_deleteError) {
              setMessage('Aktivite silinemedi. Bağlantını kontrol et.');
              setMessageTone('error');
            } finally {
              setBusy(false);
            }
          },
        },
      ],
    );
  }

  async function shareActivity(activity) {
    try {
      await Share.share({
        title: 'FitTrack aktivitesi',
        message: [
          `${activityName(activity.type)} · ${activity.date}`,
          `${formatNumber(activity.steps || 0)} adım`,
          `${Number(activity.distance || 0).toFixed(2)} km`,
          `${formatDuration(activity.duration || 0)} süre`,
          `${activity.calories || 0} kcal (tahmini)`,
        ].join('\n'),
      });
    } catch (_shareError) {
      setMessage('Aktivite paylaşılamadı.');
      setMessageTone('error');
    }
  }

  return (
    <Screen>
      <PageHeader title="Aktivite günlüğüm" subtitle="Kayıtlarını incele, düzenle veya paylaş." />
      {error ? <FeedbackBanner>{error}</FeedbackBanner> : null}
      {message ? <FeedbackBanner tone={messageTone}>{message}</FeedbackBanner> : null}

      <View className="flex-row flex-wrap gap-2">
        {FILTERS.map((item) => {
          const selected = filter === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              onPress={() => setFilter(item.id)}
              className={`min-h-11 items-center justify-center rounded-full border px-4 ${
                selected ? 'border-primary bg-primary' : 'border-border bg-card'
              }`}
            >
              <Text
                className={`text-sm ${selected ? 'text-primary-foreground' : 'text-foreground'}`}
                style={{ fontFamily: 'Andika_700Bold' }}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <BodyText className="text-sm text-muted-foreground">
        {filtered.length} aktivite bulundu.
      </BodyText>

      {loading ? (
        <EmptyState title="Kayıtlar yükleniyor" description="Aktivite geçmişin hazırlanıyor." />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={activities.length === 0 ? 'Henüz aktivite kaydı yok' : 'Bu türde kayıt bulunamadı'}
          description="Aktivite tamamladığında kayıtların burada listelenir."
        />
      ) : (
        filtered.map((activity) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            iconColor={colors.primary}
            expanded={expandedId === activity.id}
            editing={editing?.id === activity.id}
            busy={busy}
            stepsText={stepsText}
            minutesText={minutesText}
            distanceText={distanceText}
            setStepsText={setStepsText}
            setMinutesText={setMinutesText}
            setDistanceText={setDistanceText}
            onToggleRoute={() => setExpandedId((current) => current === activity.id ? null : activity.id)}
            onEdit={() => beginEdit(activity)}
            onCancelEdit={() => setEditing(null)}
            onSaveEdit={saveEdit}
            onDelete={() => confirmDelete(activity)}
            onShare={() => shareActivity(activity)}
          />
        ))
      )}
    </Screen>
  );
}

function ActivityItem({
  activity,
  iconColor,
  expanded,
  editing,
  busy,
  stepsText,
  minutesText,
  distanceText,
  setStepsText,
  setMinutesText,
  setDistanceText,
  onToggleRoute,
  onEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onShare,
}) {
  return (
    <Card className="rounded-2xl border-border py-0 shadow-none">
      <CardContent className="gap-4 px-4 py-4">
        <View className="flex-row items-start justify-between gap-3">
          <View className="flex-1 gap-1">
            <Text variant="h4" className="text-lg text-foreground" style={{ fontFamily: 'Andika_700Bold' }}>
              {activityName(activity.type)}
            </Text>
            <BodyText className="text-sm text-muted-foreground">{activity.date}</BodyText>
          </View>
          <Ionicons
            name={ACTIVITY_TYPES.find((item) => item.id === activity.type)?.icon || 'walk-outline'}
            size={24}
            color={iconColor}
          />
        </View>

        <View className="flex-row flex-wrap gap-x-5 gap-y-2">
          <BodyText className="text-sm">Adım: {formatNumber(activity.steps || 0)}</BodyText>
          <BodyText className="text-sm">Mesafe: {Number(activity.distance || 0).toFixed(2)} km</BodyText>
        </View>
        <View className="flex-row flex-wrap gap-x-4 gap-y-2">
          <BodyText className="text-sm">Süre: {formatDuration(activity.duration || 0)}</BodyText>
          <BodyText className="text-sm">Hız: {Number(activity.speed || 0).toFixed(2)} km/sa</BodyText>
          <BodyText className="text-sm">Kalori: {activity.calories || 0} kcal (tahmini)</BodyText>
        </View>
        <BodyText className="text-xs text-muted-foreground">
          Adım: {stepSourceName(activity.stepSource)} · Mesafe: {distanceSourceName(activity.distanceSource)}
        </BodyText>

        {activity.route?.length > 0 ? (
          <>
            <ActionButton variant="outline" onPress={onToggleRoute}>
              {expanded ? 'Rotayı Gizle' : 'Rotayı Görüntüle'}
            </ActionButton>
            {expanded ? <RouteMap route={activity.route} /> : null}
          </>
        ) : null}

        {editing ? (
          <View className="gap-3 rounded-xl bg-muted/50 p-4">
            {activity.type !== 'cycle' ? (
              <EditField label="Adım sayısı" value={stepsText} onChangeText={setStepsText} keyboardType="number-pad" editable={!busy} />
            ) : null}
            <EditField label="Süre (dakika)" value={minutesText} onChangeText={setMinutesText} keyboardType="decimal-pad" editable={!busy} />
            {activity.distanceSource === 'manual' ? (
              <EditField label="Mesafe (km)" value={distanceText} onChangeText={setDistanceText} keyboardType="decimal-pad" editable={!busy} />
            ) : (
              <BodyText className="text-sm text-muted-foreground">
                {activity.distanceSource === 'gps'
                  ? 'GPS mesafesi korunur.'
                  : 'Mesafe yeni adım sayısından yeniden hesaplanır.'}
              </BodyText>
            )}
            <ActionButton onPress={onSaveEdit} disabled={busy}>
              {busy ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
            </ActionButton>
            <ActionButton variant="outline" onPress={onCancelEdit} disabled={busy}>Vazgeç</ActionButton>
          </View>
        ) : (
          <View className="gap-2">
            <View className="flex-row gap-2">
              <ActionButton className="flex-1" variant="outline" onPress={onEdit} disabled={busy}>Düzenle</ActionButton>
              <ActionButton className="flex-1" variant="outline" onPress={onShare}>Paylaş</ActionButton>
            </View>
            <ActionButton variant="destructive" onPress={onDelete} disabled={busy}>Sil</ActionButton>
          </View>
        )}
      </CardContent>
    </Card>
  );
}

function EditField({ label, ...props }) {
  return (
    <View className="gap-2">
      <Label className="text-sm" style={{ fontFamily: 'Andika_700Bold' }}>{label}</Label>
      <Input accessibilityLabel={label} className="h-12 rounded-xl" {...props} />
    </View>
  );
}

function activityName(type) {
  return ACTIVITY_TYPES.find((item) => item.id === type)?.label || 'Aktivite';
}

function stepSourceName(source) {
  return source === 'sensor' ? 'Sensör' : source === 'none' ? 'Uygulanamaz' : 'Manuel';
}

function distanceSourceName(source) {
  return source === 'gps' ? 'GPS' : source === 'manual' ? 'Manuel' : 'Adım tahmini';
}

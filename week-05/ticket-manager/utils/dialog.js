import { Alert, Platform } from 'react-native';

// react-native-web does not implement Alert, so fall back to the browser dialogs.
export function notify(title, message) {
  if (Platform.OS === 'web') window.alert(`${title}\n${message}`);
  else Alert.alert(title, message);
}

export function confirm(title, message, onConfirm, confirmLabel = 'Onayla') {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Vazgeç', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}

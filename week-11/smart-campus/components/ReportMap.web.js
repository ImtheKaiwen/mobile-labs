import { StyleSheet, Text, View } from 'react-native';

// react-native-maps is native only; the web build shows the coordinates instead.
export default function ReportMap({ location }) {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Harita yalnızca mobil cihazda görüntülenir.</Text>
      <Text style={styles.text}>
        {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: 120, borderRadius: 12, backgroundColor: '#DCEFE7', justifyContent: 'center', alignItems: 'center', gap: 4 },
  text: { color: '#145C50' },
});

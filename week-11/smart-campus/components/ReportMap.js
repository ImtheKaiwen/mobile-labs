import MapView, { Marker } from 'react-native-maps';

export default function ReportMap({ location, title, description }) {
  return (
    <MapView
      style={{ width: '100%', height: 230, borderRadius: 12 }}
      initialRegion={{ ...location, latitudeDelta: 0.005, longitudeDelta: 0.005 }}
    >
      <Marker coordinate={location} title={title} description={description} />
    </MapView>
  );
}

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { products } from '../../data/products';

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const product = products.find((item) => item.id === id);

  return (
    <View style={styles.container}>
      {product ? (
        <View style={styles.card}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price.toLocaleString('tr-TR')} TL</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Text>Kategori: {product.category}</Text>
          <Text style={{ color: product.stock > 0 ? '#15803d' : '#b91c1c', fontWeight: '700' }}>
            {product.stock > 0 ? `Stokta (${product.stock} adet)` : 'Stokta yok'}
          </Text>
        </View>
      ) : (
        <Text style={styles.error}>Ürün bulunamadı.</Text>
      )}
      <Pressable style={styles.button} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}>
        <Text style={styles.buttonText}>Ürün Listesine Dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 14 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 20, gap: 10, borderWidth: 1, borderColor: '#e7e5e4' },
  name: { fontSize: 24, fontWeight: '800', color: '#1c1917' },
  price: { fontSize: 22, fontWeight: '800', color: '#b45309' },
  description: { color: '#57534e', lineHeight: 20 },
  error: { color: '#b91c1c', textAlign: 'center', fontSize: 16, marginTop: 30 },
  button: { backgroundColor: '#1c1917', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '700' },
});

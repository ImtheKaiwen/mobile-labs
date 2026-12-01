import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product, onPress }) {
  const inStock = product.stock > 0;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price.toLocaleString('tr-TR')} TL</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={[styles.stock, { color: inStock ? '#15803d' : '#b91c1c' }]}>{inStock ? 'Stokta' : 'Stokta yok'}</Text>
      </View>
    </Pressable>
  );
}

// Warm neutral palette: price is the strongest element after the name, stock state is colour coded.
const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, gap: 8, borderWidth: 1, borderColor: '#e7e5e4' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 17, fontWeight: '700', color: '#1c1917' },
  price: { fontSize: 16, fontWeight: '800', color: '#b45309' },
  category: { color: '#78716c' },
  stock: { fontWeight: '700' },
});

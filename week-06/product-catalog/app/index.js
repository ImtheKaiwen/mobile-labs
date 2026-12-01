import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ProductListScreen() {
  const router = useRouter();

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ padding: 16, gap: 10 }}
      renderItem={({ item }) => <ProductCard product={item} onPress={() => router.push(`/product/${item.id}`)} />}
    />
  );
}

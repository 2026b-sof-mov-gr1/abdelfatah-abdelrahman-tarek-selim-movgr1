import { FlatList, StyleSheet, Text, View } from 'react-native';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../data/products';
import { colors, screen } from '../styles/theme';

export default function ProductsScreen({ navigation, route }) {
  const { category } = route.params ?? {};
  const data = category ? getProducts(category.id) : [];

  return (
    <View style={screen}>
      <Text style={styles.lead}>Selecciona un producto:</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No hay productos en esta categoría.</Text>}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('Brands', { category, product: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  lead: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 24,
  },
});

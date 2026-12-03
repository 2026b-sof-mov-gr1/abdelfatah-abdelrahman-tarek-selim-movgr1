import { FlatList, StyleSheet, Text, View } from 'react-native';
import BrandCard from '../components/BrandCard';
import { getBrands } from '../data/brands';
import { colors, screen } from '../styles/theme';

export default function BrandsScreen({ navigation, route }) {
  const { category, product } = route.params ?? {};
  const data = product ? getBrands(product.id) : [];

  return (
    <View style={screen}>
      <Text style={styles.lead}>Selecciona una marca:</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No hay marcas para este producto.</Text>}
        renderItem={({ item }) => (
          <BrandCard
            item={item}
            onPress={() => navigation.navigate('Models', { category, product, brand: item })}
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

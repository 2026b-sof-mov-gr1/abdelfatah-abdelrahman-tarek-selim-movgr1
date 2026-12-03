import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import CategoryCard from '../components/CategoryCard';
import { categories } from '../data/categories';
import { colors, field, screen } from '../styles/theme';

export default function CategoriesScreen({ navigation }) {
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Buscar categoría"
          onPress={() => {
            setSearching((open) => !open);
            setQuery('');
          }}
          hitSlop={8}
          style={({ pressed }) => ({ marginRight: 8, opacity: pressed ? 0.5 : 1 })}
        >
          <MaterialCommunityIcons name="magnify" size={24} color={colors.text} />
        </Pressable>
      ),
    });
  }, [navigation]);

  const q = query.trim().toLowerCase();
  const data = q
    ? categories.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(q))
    : categories;

  return (
    <View style={screen}>
      <Text style={styles.question}>¿Qué producto necesitas solucionar?</Text>
      {searching ? (
        <TextInput
          value={query}
          onChangeText={setQuery}
          accessibilityLabel="Buscar categoría"
          placeholder="Buscar categoría"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus
          style={[field, styles.search]}
        />
      ) : null}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columns}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No hay categorías con ese nombre.</Text>}
        renderItem={({ item }) => (
          <CategoryCard
            item={item}
            onPress={() => navigation.navigate('Products', { category: item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  question: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: colors.text,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  search: {
    marginHorizontal: 20,
    marginTop: 12,
  },
  list: {
    padding: 14,
  },
  columns: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 24,
  },
});

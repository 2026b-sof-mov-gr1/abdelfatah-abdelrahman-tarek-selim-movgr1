import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLayoutEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import ModelCard from '../components/ModelCard';
import { getModels } from '../data/models';
import { colors, field, screen } from '../styles/theme';

export default function ModelsScreen({ navigation, route }) {
  const { category, product, brand } = route.params ?? {};
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const models = product && brand ? getModels(product, brand) : [];
  const q = query.trim().toLowerCase();
  const data = q ? models.filter((item) => item.name.toLowerCase().includes(q)) : models;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Buscar modelo"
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

  return (
    <View style={screen}>
      <Text style={styles.lead}>Selecciona un modelo:</Text>
      {searching ? (
        <TextInput
          value={query}
          onChangeText={setQuery}
          accessibilityLabel="Buscar modelo"
          placeholder="Buscar modelo"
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
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.empty}>No hay modelos para esta marca.</Text>}
        renderItem={({ item }) => (
          <ModelCard
            item={item}
            icon={product?.icon ?? 'package-variant'}
            onPress={() =>
              navigation.navigate('Chat', { category, product, brand, model: item })
            }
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
  search: {
    marginHorizontal: 16,
    marginBottom: 12,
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

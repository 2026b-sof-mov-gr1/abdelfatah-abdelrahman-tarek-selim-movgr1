import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormModal from '../components/FormModal';
import { useHistory } from '../context/HistoryContext';
import { colors, field, screen, shadow } from '../styles/theme';

const empty = { product: '', brand: '', model: '', problem: '' };

export default function HistoryScreen() {
  const { items, addItem, updateItem, deleteItem } = useHistory();
  const [query, setQuery] = useState('');
  const [form, setForm] = useState(null);

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      [item.product, item.brand, item.model, item.problem].some((value) =>
        value.toLowerCase().includes(q),
      ),
    );
  }, [items, query]);

  function confirmDelete(id) {
    Alert.alert('Eliminar consulta', '¿Estás seguro de que deseas eliminar este registro?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          deleteItem(id);
          if (Platform.OS === 'android') {
            ToastAndroid.show('Registro eliminado correctamente', ToastAndroid.SHORT);
          }
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={screen} edges={['top']}>
      <Text style={styles.header}>Historial</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        accessibilityLabel="Buscar consulta"
        placeholder="Buscar consulta"
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        style={[field, styles.search]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Nueva consulta"
        onPress={() => setForm({ ...empty })}
        android_ripple={{ color: colors.primaryLight }}
        style={({ pressed }) => [styles.create, pressed && styles.pressed]}
      >
        <Text style={styles.createText}>Nueva consulta</Text>
      </Pressable>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Aún no hay consultas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.product}>{item.product}</Text>
            <Text style={styles.meta}>
              {item.brand} · {item.model}
            </Text>
            <Text style={styles.problem}>{item.problem}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Editar ${item.product}`}
                onPress={() =>
                  setForm({
                    id: item.id,
                    product: item.product,
                    brand: item.brand,
                    model: item.model,
                    problem: item.problem,
                  })
                }
                style={({ pressed }) => [styles.action, pressed && styles.pressed]}
              >
                <Text style={styles.edit}>Editar</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Eliminar ${item.product}`}
                onPress={() => confirmDelete(item.id)}
                style={({ pressed }) => [styles.action, pressed && styles.pressed]}
              >
                <Text style={styles.delete}>Eliminar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      {form ? (
        <FormModal
          visible
          title={form.id ? 'Editar consulta' : 'Nueva consulta'}
          initialValues={form}
          onCancel={() => setForm(null)}
          onSave={(values) => {
            if (form.id) updateItem(form.id, values);
            else addItem(values);
            setForm(null);
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    paddingVertical: 14,
  },
  search: {
    marginHorizontal: 16,
  },
  create: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    ...shadow,
  },
  product: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    marginTop: 2,
    color: colors.textSecondary,
  },
  problem: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 21,
    color: colors.text,
  },
  date: {
    marginTop: 6,
    fontSize: 12,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  action: {
    minHeight: 40,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  edit: {
    color: colors.primary,
    fontWeight: '700',
  },
  delete: {
    color: colors.danger,
    fontWeight: '700',
  },
  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 24,
  },
  pressed: {
    opacity: 0.75,
  },
});

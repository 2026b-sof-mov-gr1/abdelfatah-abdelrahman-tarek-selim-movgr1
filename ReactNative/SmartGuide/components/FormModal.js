import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { colors, field } from '../styles/theme';

const fields = [
  ['product', 'Producto'],
  ['brand', 'Marca'],
  ['model', 'Modelo'],
  ['problem', 'Problema'],
];

export default function FormModal({ visible, title, initialValues, onCancel, onSave }) {
  const [values, setValues] = useState(initialValues);

  function save() {
    const clean = {
      product: values.product.trim(),
      brand: values.brand.trim(),
      model: values.model.trim(),
      problem: values.problem.trim(),
    };
    if (!clean.product || !clean.brand || !clean.model || !clean.problem) {
      Alert.alert('Faltan datos', 'Completa producto, marca, modelo y el problema.');
      return;
    }
    onSave(clean);
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
        <View style={styles.sheet}>
          <Text style={styles.title}>{title}</Text>
          {fields.map(([key, label]) => (
            <View key={key} style={styles.field}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                accessibilityLabel={label}
                value={values[key]}
                onChangeText={(text) => setValues((prev) => ({ ...prev, [key]: text }))}
                placeholder={label}
                placeholderTextColor={colors.textSecondary}
                multiline={key === 'problem'}
                style={[field, key === 'problem' && styles.problem]}
              />
            </View>
          ))}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Guardar"
            onPress={save}
            android_ripple={{ color: colors.primaryLight }}
            style={({ pressed }) => [styles.save, pressed && styles.pressed]}
          >
            <Text style={styles.saveText}>Guardar</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancelar"
            onPress={onCancel}
            style={({ pressed }) => [styles.cancel, pressed && styles.pressed]}
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(36, 32, 56, 0.4)',
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  sheet: {
    backgroundColor: colors.white,
    borderRadius: 24,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  field: {
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  problem: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  save: {
    marginTop: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  cancel: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});

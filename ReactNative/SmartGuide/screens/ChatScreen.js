import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import ChatBubble from '../components/ChatBubble';
import FormModal from '../components/FormModal';
import { useHistory } from '../context/HistoryContext';
import { getAssistantReply, greeting } from '../services/assistant';
import { colors, field, screen } from '../styles/theme';

export default function ChatScreen({ route }) {
  const { category, product, brand, model } = route.params ?? {};
  const { addItem } = useHistory();
  const listRef = useRef(null);
  const idRef = useRef(1);
  const [input, setInput] = useState('');
  const [draft, setDraft] = useState('');
  const [form, setForm] = useState(null);
  const [messages, setMessages] = useState(() =>
    product && brand && model
      ? [{ id: 'hi', role: 'assistant', text: greeting(product, brand, model) }]
      : [],
  );

  if (!product || !brand || !model) {
    return (
      <View style={screen}>
        <Text style={styles.missing}>Faltan los datos del producto. Vuelve y elige un modelo.</Text>
      </View>
    );
  }

  function nextId() {
    idRef.current += 1;
    return String(idRef.current);
  }

  function send() {
    const text = input.trim();
    if (!text) return;
    const reply = getAssistantReply({ category, product, brand, model }, text);
    setInput('');
    setDraft(text);
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', text },
      { id: nextId(), role: 'assistant', text: reply },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={88}
    >
      <View style={styles.banner}>
        <Text style={styles.product}>{product.name}</Text>
        <Text style={styles.meta}>
          {category?.name} · {brand.name} · {model.code}
        </Text>
        <Text style={styles.note}>Guía en el teléfono. No hay un servicio de IA conectado.</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Guardar consulta"
          onPress={() =>
            setForm({
              product: product.name,
              brand: brand.name,
              model: model.code,
              problem: draft,
            })
          }
          style={({ pressed }) => [styles.save, pressed && styles.pressed]}
        >
          <Text style={styles.saveText}>Guardar consulta</Text>
        </Pressable>
      </View>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={styles.messages}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      />
      <View style={styles.composer}>
        <TextInput
          value={input}
          onChangeText={setInput}
          accessibilityLabel="Mensaje"
          placeholder="Describe el problema"
          placeholderTextColor={colors.textSecondary}
          multiline
          style={[field, styles.input]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Enviar mensaje"
          onPress={send}
          disabled={input.trim().length === 0}
          style={({ pressed }) => [
            styles.send,
            input.trim().length === 0 && styles.sendOff,
            pressed && styles.pressed,
          ]}
        >
          <MaterialCommunityIcons name="send" size={20} color={colors.white} />
        </Pressable>
      </View>
      {form ? (
        <FormModal
          visible
          title="Nueva consulta"
          initialValues={form}
          onCancel={() => setForm(null)}
          onSave={(values) => {
            addItem(values);
            setForm(null);
          }}
        />
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingHorizontal: 16,
    paddingBottom: 8,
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
  note: {
    marginTop: 4,
    fontSize: 12,
    color: colors.textSecondary,
  },
  save: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  saveText: {
    color: colors.primary,
    fontWeight: '700',
  },
  messages: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.primaryLight,
  },
  input: {
    flex: 1,
    maxHeight: 100,
  },
  send: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendOff: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.75,
  },
  missing: {
    padding: 20,
    color: colors.textSecondary,
  },
});

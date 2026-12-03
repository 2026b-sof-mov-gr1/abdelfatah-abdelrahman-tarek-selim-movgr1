import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, screen } from '../styles/theme';

export default function TalleresScreen() {
  return (
    <SafeAreaView style={screen} edges={['top']}>
      <Text style={styles.header}>Talleres</Text>
      <View style={styles.card}>
        <MaterialCommunityIcons name="robot-outline" size={36} color={colors.primary} />
        <Text style={styles.title}>SmartGuide AI</Text>
        <Text style={styles.body}>
          Las respuestas del chat se arman en el teléfono con reglas locales. Esta versión no se
          conecta a un servicio de inteligencia artificial.
        </Text>
      </View>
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
  card: {
    margin: 16,
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
});

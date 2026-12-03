import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, shadow } from '../styles/theme';

export default function BrandCard({ item, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.name}
      onPress={onPress}
      android_ripple={{ color: colors.primaryLight }}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.mark}>
        <Text style={[styles.markText, { color: item.color }]} numberOfLines={1}>
          {item.mark}
        </Text>
      </View>
      <Text style={styles.name}>{item.name}</Text>
      <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 12,
    marginBottom: 12,
    ...shadow,
  },
  pressed: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  mark: {
    width: 84,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  markText: {
    fontSize: 13,
    fontWeight: '800',
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
});

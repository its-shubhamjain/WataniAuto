import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, layout, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';

type OptionCardProps = { label: string; selected: boolean; onPress: () => void; caption?: string; image?: number };

export function OptionCard({ label, selected, onPress, caption, image }: OptionCardProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}>
      <View style={styles.ring}>{selected ? <View style={styles.dot} /> : null}</View>
      <View style={styles.text}>
        <AppText variant="bodyLarge">{label}</AppText>
        {caption ? <AppText variant="caption">{caption}</AppText> : null}
      </View>
      {image ? <Image source={image} style={styles.image} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: layout.controlHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
  },
  selected: { borderColor: colors.text, backgroundColor: colors.surface },
  text: { flex: 1 },
  image: { width: 36, height: 24 },
  ring: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.text },
});

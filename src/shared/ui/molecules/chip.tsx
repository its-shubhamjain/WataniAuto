import { Pressable, StyleSheet } from 'react-native';

import { colors, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';

type ChipProps = { label: string; selected: boolean; onPress: () => void };

export function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      aria-pressed={selected}
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}>
      <AppText tone={selected ? 'default' : 'secondary'}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  selected: { borderColor: colors.text },
});

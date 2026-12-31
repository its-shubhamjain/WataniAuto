import { StyleSheet, View, type ViewProps } from 'react-native';

import { verticalGradient } from '@/shared/theme/gradient';
import { colors, radius, spacing } from '@/shared/theme/tokens';

export function Card({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    ...verticalGradient(colors.surface, colors.surfaceEnd),
    overflow: 'hidden',
  },
});

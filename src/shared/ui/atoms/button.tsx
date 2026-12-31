import { Pressable, StyleSheet } from 'react-native';

import { horizontalGradient } from '@/shared/theme/gradient';
import { colors, layout, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from './app-text';

type ButtonProps = { label: string; onPress: () => void; disabled?: boolean; kind?: 'primary' | 'secondary' | 'danger' };

export function Button({ label, onPress, disabled = false, kind = 'primary' }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[kind], pressed && styles.pressed, disabled && styles.disabled]}>
      <AppText variant="bodyLarge" tone={kind === 'danger' ? 'error' : 'default'}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: layout.controlHeight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  primary: { backgroundColor: colors.primary, ...horizontalGradient(colors.primary, colors.primaryEnd) },
  secondary: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  danger: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: colors.border, borderRadius: 0 },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
});

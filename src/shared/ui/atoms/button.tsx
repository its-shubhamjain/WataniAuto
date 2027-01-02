import { Pressable, StyleSheet } from 'react-native';

import { glassButton, glassOutline } from '@/shared/theme/glass';
import { horizontalGradient } from '@/shared/theme/gradient';
import { colors, layout, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from './app-text';

type ButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  /** "glass" is for buttons on a photo, and "outline" for the website menu. */
  kind?: 'primary' | 'secondary' | 'danger' | 'glass' | 'outline';
  size?: 'medium' | 'large';
};

export function Button({ label, onPress, disabled = false, kind = 'primary', size = 'medium' }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, styles[kind], size === 'large' && styles.large, pressed && styles.pressed, disabled && styles.disabled]}>
      <AppText variant={size === 'large' || kind === 'outline' ? 'heading' : 'bodyLarge'} tone={kind === 'danger' ? 'error' : 'default'}>{label}</AppText>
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
  glass: glassButton,
  outline: { ...glassOutline, minHeight: 48, paddingHorizontal: spacing.xs, borderRadius: radius.web },
  large: { minWidth: 200, minHeight: 64, borderRadius: radius.web },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
});

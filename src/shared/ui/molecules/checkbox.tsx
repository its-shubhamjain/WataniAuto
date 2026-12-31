import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';

type CheckboxProps = { label: string; checked: boolean; error?: string; onChange: (checked: boolean) => void };

export function Checkbox({ label, checked, error, onChange }: CheckboxProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        accessibilityState={{ checked }}
        aria-checked={checked}
        onPress={() => onChange(!checked)}
        style={styles.row}>
        <View style={[styles.box, checked && styles.checked]}>
          {checked ? <AppText variant="caption">✓</AppText> : null}
        </View>
        <AppText style={styles.label}>{label}</AppText>
      </Pressable>
      {error ? (
        <AppText variant="caption" tone="error">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs / 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  box: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.text,
  },
  checked: { backgroundColor: colors.primaryEnd },
  label: { flex: 1 },
});

import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, layout, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { DirectionalIcon, Icon, type IconName } from '../atoms/icon';

type MenuRowProps = { icon?: IconName; label: string; onPress: () => void; trailing?: ReactNode };

export function MenuRow({ icon, label, onPress, trailing }: MenuRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, icon !== undefined && styles.boxed, pressed && styles.pressed]}>
      {icon ? (
        <View style={styles.icon}>
          <Icon name={icon} size={20} />
        </View>
      ) : null}
      <AppText variant="bodyLarge" style={styles.label}>
        {label}
      </AppText>
      {trailing ?? <DirectionalIcon name="chevron-right" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  boxed: {
    minHeight: layout.controlHeight,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.7 },
  icon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.tile,
  },
  label: { flex: 1 },
});

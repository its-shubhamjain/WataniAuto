import { Pressable, StyleSheet, View } from 'react-native';

import { verticalGradient } from '@/shared/theme/gradient';
import { colors, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { DirectionalIcon } from '../atoms/icon';

type SectionHeaderProps = { title: string; action?: { label: string; onPress: () => void } };

export function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.bar} />
      <AppText variant="heading" accessibilityRole="header" style={styles.title}>
        {title}
      </AppText>
      {action ? (
        <Pressable accessibilityRole="button" hitSlop={12} onPress={action.onPress} style={styles.action}>
          <AppText variant="caption">{action.label}</AppText>
          <DirectionalIcon name="chevron-double-right" size={16} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  bar: {
    width: 3,
    height: 20,
    backgroundColor: colors.accent,
    ...verticalGradient(colors.accent, colors.accentEnd),
  },
  title: { flex: 1 },
  action: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs / 2 },
});

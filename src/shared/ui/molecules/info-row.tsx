import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';

type InfoRowProps = { label: string; value: string; strong?: boolean };

export function InfoRow({ label, value, strong = false }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <AppText variant={strong ? 'bodyLarge' : 'body'} tone={strong ? 'default' : 'secondary'}>
        {label}
      </AppText>
      <AppText variant={strong ? 'bodyLarge' : 'body'} align="end" style={styles.value}>
        {value}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  value: { flexShrink: 1 },
});

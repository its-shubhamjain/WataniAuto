import { Children, type PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';

const columnWidth = { mobile: '100%', tablet: '48%', desktop: '32%' } as const;

/** One column on phones, two on tablets and three on desktops. */
export function Grid({ children }: PropsWithChildren) {
  const width = columnWidth[useBreakpoint()];
  return (
    <View style={styles.grid}>
      {Children.map(children, (child) => (
        <View style={{ width }}>{child}</View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: '2%', rowGap: spacing.sm },
});

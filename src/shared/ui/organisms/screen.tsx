import { useEffect, type PropsWithChildren, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { hideWebLoader } from '@/shared/ui/hide-web-loader';

type ScreenProps = PropsWithChildren<{
  width?: 'content' | 'form';
  backdrop?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}>;

/** Page frame: safe area, scrolling, and a centred column that stops growing on wide screens. */
export function Screen({ width = 'content', backdrop, header, footer, children }: ScreenProps) {
  const isMobile = useBreakpoint() === 'mobile';
  // Here and not in the root layout, because each screen's code downloads after the layout is ready.
  useEffect(hideWebLoader, []);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
      {backdrop}
      {header}
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={[styles.column, styles[width], isMobile ? styles.mobile : styles.wide]}>{children}</View>
        {footer}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  column: { flexGrow: 1, width: '100%', alignSelf: 'center', gap: spacing.md },
  content: { maxWidth: layout.contentMaxWidth },
  form: { maxWidth: 480 },
  mobile: { padding: spacing.md },
  wide: { padding: spacing.xl },
});

import { Children, useEffect, type PropsWithChildren, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { hideWebLoader } from '@/shared/ui/hide-web-loader';

type ScreenProps = PropsWithChildren<{
  width?: 'content' | 'form';
  backdrop?: ReactNode;
  header?: ReactNode;
  /** Full-width content at the top of the page. The header then stays pinned over it, inside the scroll area. */
  hero?: ReactNode;
  footer?: ReactNode;
}>;

/** Page frame: safe area, scrolling, and a centred column that stops growing on wide screens. */
export function Screen({ width = 'content', backdrop, header, hero, footer, children }: ScreenProps) {
  // A page can be only a hero. Then the footer follows it directly.
  const hasContent = Children.toArray(children).length > 0;
  const isMobile = useBreakpoint() === 'mobile';
  // Here and not in the root layout, because each screen's code downloads after the layout is ready.
  useEffect(hideWebLoader, []);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.page}>
      {backdrop}
      {hero ? null : header}
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        stickyHeaderIndices={hero && header ? [0] : undefined}>
        {hero ? header : null}
        {hero}
        {hasContent ? (
          <View style={[styles.column, styles[width], isMobile ? styles.mobile : styles.wide, footer ? styles.aboveFooter : null]}>
            {children}
          </View>
        ) : null}
        {footer}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  aboveFooter: { marginBottom: spacing.xxl },
  page: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1 },
  column: { flexGrow: 1, width: '100%', alignSelf: 'center', gap: spacing.md },
  content: { maxWidth: layout.contentMaxWidth },
  form: { maxWidth: 480 },
  mobile: { padding: spacing.md },
  wide: { padding: spacing.xl },
});

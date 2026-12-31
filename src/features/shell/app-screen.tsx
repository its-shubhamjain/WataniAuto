import type { PropsWithChildren, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { colors, layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { BackButton } from '@/shared/ui/atoms/back-button';
import { Breadcrumbs, type Crumb } from '@/shared/ui/molecules/breadcrumbs';
import { SectionHeader } from '@/shared/ui/molecules/section-header';
import { Screen } from '@/shared/ui/organisms/screen';
import { useGoBack } from '@/shared/ui/use-go-back';

import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

type AppScreenProps = PropsWithChildren<{
  title?: string;
  showBack?: boolean;
  backBesideTitle?: boolean;
  /** The page this one belongs to. Home when left out. */
  parent?: Crumb;
  width?: 'content' | 'form';
  /** A second row in the website header. Phones have no header, so they do not show it. */
  headerRow?: ReactNode;
  /** A full-width picture that starts behind the website header. Phones do not show it. */
  hero?: ReactNode;
}>;

/** Page frame for the main app. Wide screens get the website header and footer; phones rely on the tab bar. */
export function AppScreen({ title, showBack = false, backBesideTitle = false, parent, width, headerRow, hero, children }: AppScreenProps) {
  const { t } = useTranslation();
  const isWide = useBreakpoint() !== 'mobile';
  const goBack = useGoBack(parent?.href ?? '/home');

  const renderTop = (text: string) => {
    if (isWide) {
      const home: Crumb = { title: t('nav.home'), href: '/home' };
      return <Breadcrumbs trail={parent ? [home, parent] : [home]} current={text} />;
    }
    if (showBack && backBesideTitle) {
      return (
        <View style={styles.row}>
          <BackButton onPress={goBack} />
          <AppText variant="heading" accessibilityRole="header" style={styles.title}>
            {text}
          </AppText>
        </View>
      );
    }
    return (
      <>
        {showBack ? <BackButton onPress={goBack} /> : null}
        <SectionHeader title={text} />
      </>
    );
  };

  return (
    <Screen
      width={width}
      header={isWide ? <SiteHeader>{headerRow}</SiteHeader> : null}
      hero={isWide && hero ? <View style={headerRow ? styles.heroUnderRows : styles.hero}>{hero}</View> : null}
      footer={isWide ? <SiteFooter /> : null}>
      {title ? <View style={styles.top}>{renderTop(title)}</View> : null}
      {children}
    </Screen>
  );
}

const ROWS_HEIGHT = layout.siteNavHeight + layout.brandRowHeight;

const styles = StyleSheet.create({
  // Pulled up by the height of the header, and never shorter than it, so the page below stays clear of it.
  hero: { marginTop: -layout.siteNavHeight, minHeight: layout.siteNavHeight },
  heroUnderRows: { marginTop: -ROWS_HEIGHT, minHeight: ROWS_HEIGHT },
  top: { gap: spacing.sm, paddingBottom: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  title: { flex: 1 },
});

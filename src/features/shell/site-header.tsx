import { useGlobalSearchParams, usePathname, useRouter, type Href } from 'expo-router';
import { Fragment, useState, type PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { BODY_TYPES } from '@/features/catalogue/catalogue-repository';
import { parseBodyType } from '@/features/catalogue/filter-models';
import { useSession } from '@/features/session/session-provider';
import { glassHeader } from '@/shared/theme/glass';
import { colors, fonts, layout, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Icon } from '@/shared/ui/atoms/icon';
import { Logo } from '@/shared/ui/atoms/logo';
import { LanguageMenu } from '@/shared/ui/molecules/language-menu';
import { MenuRow } from '@/shared/ui/molecules/menu-row';
import { Dialog } from '@/shared/ui/organisms/dialog';

/** The website header. `children` is an optional second row, such as the brands on Home. */
export function SiteHeader({ children }: PropsWithChildren) {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useSession();
  const isDesktop = useBreakpoint() === 'desktop';
  const isModels = usePathname() === '/models';
  const params = useGlobalSearchParams<{ type?: string; brand?: string }>();
  const openType = parseBodyType(params.type);
  const [menuOpen, setMenuOpen] = useState(false);

  const open = (href: Href) => {
    setMenuOpen(false);
    router.navigate(href);
  };

  return (
    <View role="banner" style={styles.header}>
      <View style={[styles.inner, isDesktop && styles.desktop]}>
        <Pressable accessibilityRole="link" accessibilityLabel={t('common.appName')} hitSlop={8} onPress={() => open('/home')}>
          <Logo height={40} />
        </Pressable>
        <View style={styles.links}>
          {isDesktop ? (
            <>
              <NavLink label={t('models.all')} selected={isModels && !openType && !params.brand} onPress={() => open('/models')} />
              <Separator />
              {BODY_TYPES.map((type) => (
                <Fragment key={type}>
                  <NavLink
                    label={t(`models.${type}`)}
                    selected={isModels && openType === type}
                    onPress={() => open({ pathname: '/models', params: { type } })}
                  />
                  <Separator />
                </Fragment>
              ))}
            </>
          ) : null}
          <View style={styles.language}>
            <LanguageMenu />
          </View>
          <Separator />
          <Pressable accessibilityRole="button" accessibilityLabel={t('menu.open')} hitSlop={8} onPress={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </Pressable>
        </View>
      </View>
      {children}
      <Dialog placement="side" visible={menuOpen} title={t('common.appName')} onClose={() => setMenuOpen(false)}>
        <View>
          <MenuRow label={t('nav.home')} onPress={() => open('/home')} />
          <MenuRow label={t('models.title')} onPress={() => open('/models')} />
          <MenuRow label={t('nav.explore')} onPress={() => open('/explore')} />
          <MenuRow label={t('nav.bookings')} onPress={() => open('/bookings')} />
          <MenuRow label={t('nav.profile')} onPress={() => open('/profile')} />
          {session.status === 'guest' ? <MenuRow label={t('nav.login')} onPress={() => open('/login')} /> : null}
        </View>
      </Dialog>
    </View>
  );
}

const Separator = () => <View style={styles.separator} />;

type NavLinkProps = { label: string; onPress: () => void; selected?: boolean };

function NavLink({ label, onPress, selected = false }: NavLinkProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <Pressable
      accessibilityRole="link"
      aria-current={selected ? 'page' : undefined}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={onPress}
      style={[styles.link, (selected || hovered) && styles.highlight]}>
      <AppText variant="bodyLarge" numberOfLines={1} style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Above the page content, so the shadow falls on it.
  header: { ...glassHeader, zIndex: 1 },
  inner: {
    height: layout.siteNavHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xxl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  desktop: { paddingHorizontal: layout.siteGutter },
  links: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  link: { height: 36, justifyContent: 'center', paddingHorizontal: 12, borderRadius: radius.web },
  highlight: { backgroundColor: colors.tile },
  label: { fontFamily: fonts.medium },
  language: { paddingHorizontal: 12 },
  separator: { width: 1, height: 24, backgroundColor: colors.border },
});

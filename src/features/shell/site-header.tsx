import { useGlobalSearchParams, usePathname, useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { BODY_TYPES } from '@/features/catalogue/catalogue-repository';
import { parseBodyType } from '@/features/catalogue/filter-models';
import { useSession } from '@/features/session/session-provider';
import { usePreferences } from '@/shared/i18n/preferences';
import { colors, layout, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Icon } from '@/shared/ui/atoms/icon';
import { Logo } from '@/shared/ui/atoms/logo';
import { MenuRow } from '@/shared/ui/molecules/menu-row';
import { Dialog } from '@/shared/ui/organisms/dialog';

export function SiteHeader() {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useSession();
  const isDesktop = useBreakpoint() === 'desktop';
  const language = usePreferences((state) => state.language);
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const isModels = usePathname() === '/models';
  const openType = parseBodyType(useGlobalSearchParams<{ type?: string }>().type);
  const [menuOpen, setMenuOpen] = useState(false);

  const open = (href: Href) => {
    setMenuOpen(false);
    router.navigate(href);
  };

  return (
    <View role="banner" style={styles.header}>
      <View style={styles.inner}>
        <Pressable accessibilityRole="link" accessibilityLabel={t('common.appName')} hitSlop={8} onPress={() => open('/home')}>
          <Logo />
        </Pressable>
        <View style={styles.links}>
          {isDesktop ? (
            <>
              <NavLink label={t('models.all')} selected={isModels && !openType} onPress={() => open('/models')} />
              {BODY_TYPES.map((type) => (
                <NavLink
                  key={type}
                  label={t(`models.${type}`)}
                  selected={isModels && openType === type}
                  onPress={() => open({ pathname: '/models', params: { type } })}
                />
              ))}
            </>
          ) : null}
          <NavLink
            label={language === 'ar' ? t('language.english') : t('language.arabic')}
            onPress={() => chooseLanguage(language === 'ar' ? 'en' : 'ar')}
          />
          <Pressable accessibilityRole="button" accessibilityLabel={t('menu.open')} hitSlop={8} onPress={() => setMenuOpen(true)}>
            <Icon name="menu" />
          </Pressable>
        </View>
      </View>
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

type NavLinkProps = { label: string; onPress: () => void; selected?: boolean };

function NavLink({ label, onPress, selected = false }: NavLinkProps) {
  return (
    <Pressable
      accessibilityRole="link"
      aria-current={selected ? 'page' : undefined}
      hitSlop={8}
      onPress={onPress}
      style={[styles.link, selected && styles.selected]}>
      <AppText>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.surfaceEnd, borderBottomWidth: 1, borderBottomColor: colors.border },
  inner: {
    width: '100%',
    maxWidth: layout.contentMaxWidth,
    height: 72,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
  },
  links: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  link: { paddingHorizontal: spacing.xs, paddingVertical: spacing.xs / 2, borderRadius: radius.web },
  selected: { backgroundColor: colors.tile },
});

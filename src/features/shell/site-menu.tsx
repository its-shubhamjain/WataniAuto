import { Image } from 'expo-image';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { useSession } from '@/features/session/session-provider';
import type { SessionUser } from '@/features/session/session-repository';
import { colors, fonts, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { DirectionalIcon, Icon } from '@/shared/ui/atoms/icon';
import { IconButton } from '@/shared/ui/atoms/icon-button';
import { Dialog } from '@/shared/ui/organisms/dialog';

import { ACCOUNT_LINKS, CAR_LINKS, COMPANY_MENU_LINKS, type MenuIcon, type MenuLink } from './menu-links';

type SiteMenuProps = { visible: boolean; onClose: () => void };

/** The panel behind the menu button of the website header. */
export function SiteMenu({ visible, onClose }: SiteMenuProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useSession();
  const isDesktop = useBreakpoint() === 'desktop';

  const open = (href: Href) => {
    onClose();
    router.navigate(href);
  };
  const rows = (links: MenuLink[], large = false) =>
    links.map(({ label, icon, href, highlighted }) => (
      <Row
        key={label}
        label={t(`menu.${label}`)}
        icon={icon}
        large={large}
        highlighted={highlighted}
        onPress={href ? () => open(href) : undefined}
      />
    ));

  return (
    <Dialog placement="side" visible={visible} title={t('menu.title')} onClose={onClose}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.content}>
        {session.status === 'guest' ? (
          <View style={[styles.section, styles.guest]}>
            <View style={styles.button}>
              <Button kind="outline" label={t('nav.login')} onPress={() => open('/login')} />
            </View>
            <View style={styles.button}>
              <Button kind="outline" label={t('menu.register')} onPress={() => open('/register')} />
            </View>
          </View>
        ) : null}
        {session.status === 'signedIn' ? (
          <>
            <Person user={session.user} onOpen={() => open('/profile')} onEdit={() => open('/profile/edit')} />
            <View style={[styles.section, styles.account]}>{rows(ACCOUNT_LINKS, true)}</View>
          </>
        ) : null}
        <View style={[styles.section, styles.cars]}>
          {/* The header has no room for the car types below the desktop width. */}
          {isDesktop ? null : <Row label={t('models.title')} icon="car-multiple" onPress={() => open('/models')} />}
          {rows(CAR_LINKS)}
        </View>
        <View style={styles.company}>{rows(COMPANY_MENU_LINKS)}</View>
      </ScrollView>
    </Dialog>
  );
}

type PersonProps = { user: SessionUser; onOpen: () => void; onEdit: () => void };

function Person({ user, onOpen, onEdit }: PersonProps) {
  const { t } = useTranslation();
  return (
    <View style={[styles.section, styles.person]}>
      <Pressable accessibilityRole="link" accessibilityLabel={t('nav.profile')} onPress={onOpen} style={styles.profile}>
        <View style={styles.avatar}>
          <Icon name="account" size={32} />
        </View>
        <View style={styles.details}>
          <AppText variant="heading" numberOfLines={1}>
            {user.name || t('nav.profile')}
          </AppText>
          <AppText numberOfLines={1}>{user.email}</AppText>
        </View>
      </Pressable>
      <IconButton icon="pencil" label={t('profile.edit')} onPress={onEdit} />
    </View>
  );
}

type RowProps = { label: string; icon: MenuIcon; onPress?: () => void; large?: boolean; highlighted?: boolean };

function Row({ label, icon, onPress, large = false, highlighted = false }: RowProps) {
  const content = (
    <>
      <View aria-hidden style={[styles.icon, highlighted && styles.glow]}>
        {/* Pictures are numbers on phones but objects on the web, so only names can be told apart. */}
        {typeof icon === 'string' ? <Icon name={icon} /> : <Image source={icon} style={highlighted ? styles.smallPicture : styles.picture} />}
      </View>
      <AppText variant={large ? 'heading' : 'bodyLarge'} style={[styles.label, large && styles.largeLabel]}>
        {label}
      </AppText>
      <DirectionalIcon name="chevron-right" />
    </>
  );
  const style = [styles.row, large && styles.largeRow];
  if (!onPress) return <View style={style}>{content}</View>;
  return (
    <Pressable accessibilityRole="link" onPress={onPress} style={({ pressed }) => [style, pressed && styles.pressed]}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // As wide as the panel, so it does not cut off the glow.
  scroll: { marginHorizontal: -spacing.xl },
  content: { paddingHorizontal: spacing.xl },
  section: { borderBottomWidth: 1, borderBottomColor: colors.border },
  guest: { flexDirection: 'row', gap: 20, paddingTop: 31, paddingBottom: 29 },
  button: { flex: 1 },
  person: { height: 79, flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  profile: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.text,
    borderRadius: 26,
    backgroundColor: colors.tile,
  },
  details: { flex: 1 },
  account: { paddingVertical: 4 },
  cars: { paddingVertical: spacing.xs },
  company: { paddingVertical: 12 },
  row: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  largeRow: { minHeight: 56 },
  label: { flex: 1 },
  largeLabel: { fontFamily: fonts.regular },
  icon: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  picture: { width: 24, height: 24 },
  smallPicture: { width: 20, height: 20 },
  glow: { borderRadius: 12, boxShadow: `0px 0px 16px ${colors.warningGlow}` },
  pressed: { opacity: 0.7 },
});

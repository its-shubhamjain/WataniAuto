import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { INFO_PAGES } from '@/features/content/pages';
import { useFormat } from '@/shared/i18n/use-format';
import { colors, fonts, layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Icon } from '@/shared/ui/atoms/icon';

import { FooterLink } from './footer-link';
import { COMPANY_LINKS, CONTACT_LINKS, SOCIAL_LINKS } from './footer-links';

export function SiteFooter() {
  const { t } = useTranslation();
  const { text } = useFormat();
  const isDesktop = useBreakpoint() === 'desktop';
  // Four columns on a desktop, two by two on a tablet.
  const column = [styles.column, !isDesktop && styles.half];

  return (
    <View role="contentinfo" style={[styles.footer, isDesktop && styles.desktop]}>
      <View style={styles.columns}>
        <View style={column}>
          {INFO_PAGES.map((page) => (
            <FooterLink key={page.id} label={text(page.title)} href={{ pathname: '/info/[page]', params: { page: page.id } }} />
          ))}
        </View>
        <View style={column}>
          {COMPANY_LINKS.map(({ label, href }) => (
            <FooterLink key={label} label={t(`footer.${label}`)} href={href} />
          ))}
        </View>
        <View style={[column, styles.contact]}>
          {CONTACT_LINKS.map((contact) => (
            // The marks keep a phone number in order inside Arabic text.
            <FooterLink key={contact.text} label={`\u2066${contact.text}\u2069`} href={contact.href} />
          ))}
        </View>
        <View style={[column, styles.follow, isDesktop && styles.followDesktop]}>
          <AppText>{t('footer.followUs')}</AppText>
          <View style={styles.social}>
            {SOCIAL_LINKS.map(({ name, icon, href }) => (
              <FooterLink key={name} label={name} href={href} icon={<Icon name={icon} />} />
            ))}
          </View>
        </View>
      </View>
      <View style={styles.bottom}>
        <AppText variant="heading" tone="muted" style={styles.rights}>
          {t('footer.rights')}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { paddingTop: 96, paddingBottom: 36, paddingHorizontal: spacing.xxl },
  desktop: { paddingHorizontal: layout.siteGutter },
  columns: { flexDirection: 'row', flexWrap: 'wrap', columnGap: spacing.md, rowGap: spacing.xxl },
  column: { flexGrow: 1, flexShrink: 1, flexBasis: 0, gap: 22 },
  half: { flexBasis: '45%' },
  contact: { gap: 2 },
  follow: { gap: spacing.xs },
  // The design starts this column level with the third link.
  followDesktop: { paddingTop: 100 },
  // 30 between the icons, or less when the column is narrow.
  social: { width: 264, maxWidth: '100%', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12 },
  bottom: { marginTop: 26, paddingTop: 36, borderTopWidth: 1, borderTopColor: colors.footerLine },
  rights: { fontFamily: fonts.regular },
});

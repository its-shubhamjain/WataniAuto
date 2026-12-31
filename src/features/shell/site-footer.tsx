import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { INFO_PAGES } from '@/features/content/pages';
import { useFormat } from '@/shared/i18n/use-format';
import { colors, layout, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { TextLink } from '@/shared/ui/atoms/text-link';

export function SiteFooter() {
  const { t } = useTranslation();
  const { text } = useFormat();
  const router = useRouter();
  return (
    <View role="contentinfo" style={styles.footer}>
      <View style={styles.inner}>
        <View style={styles.links}>
          {INFO_PAGES.map((page) => (
            <TextLink
              key={page.id}
              label={text(page.title)}
              onPress={() => router.navigate({ pathname: '/info/[page]', params: { page: page.id } })}
            />
          ))}
        </View>
        <AppText variant="caption" tone="muted">
          {t('menu.rights')}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { marginTop: spacing.xxl, borderTopWidth: 1, borderTopColor: colors.border },
  inner: {
    width: '100%',
    maxWidth: layout.contentMaxWidth,
    alignSelf: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  links: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
});

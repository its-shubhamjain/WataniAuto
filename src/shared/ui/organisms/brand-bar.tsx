import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { usePreferences } from '@/shared/i18n/preferences';
import { glassBar } from '@/shared/theme/glass';
import { layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';

import { IconButton } from '../atoms/icon-button';
import { Logo } from '../atoms/logo';
import { LanguageMenu } from '../molecules/language-menu';

/** The logo and the language switch, on top of the pages before the main app. "raised" is the glass website bar. */
export function BrandBar({ raised = false }: { raised?: boolean }) {
  const { t } = useTranslation();
  const breakpoint = useBreakpoint();
  const isArabic = usePreferences((state) => state.language) === 'ar';
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const label = isArabic ? t('language.english') : t('language.arabic');
  const switchLanguage = () => chooseLanguage(isArabic ? 'en' : 'ar');

  return (
    <View style={[styles.bar, raised && styles.raised, raised && breakpoint === 'desktop' && styles.desktop]}>
      <Logo height={raised ? 40 : undefined} />
      {breakpoint === 'mobile' ? (
        <IconButton icon="translate" label={label} onPress={switchLanguage} />
      ) : (
        <LanguageMenu />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md },
  // Above the page content, so the shadow falls on it.
  raised: { ...glassBar, height: layout.brandBarHeight, paddingVertical: 0, paddingHorizontal: spacing.xxl, zIndex: 1 },
  desktop: { paddingHorizontal: layout.siteGutter },
});

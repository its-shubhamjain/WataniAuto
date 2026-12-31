import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { usePreferences } from '@/shared/i18n/preferences';
import { spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';

import { IconButton } from '../atoms/icon-button';
import { Logo } from '../atoms/logo';
import { TextLink } from '../atoms/text-link';

/** The logo and the language switch, on top of the pages before the main app. */
export function BrandBar() {
  const { t } = useTranslation();
  const isMobile = useBreakpoint() === 'mobile';
  const isArabic = usePreferences((state) => state.language) === 'ar';
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const label = isArabic ? t('language.english') : t('language.arabic');
  const switchLanguage = () => chooseLanguage(isArabic ? 'en' : 'ar');

  return (
    <View style={styles.bar}>
      <Logo />
      {isMobile ? (
        <IconButton icon="translate" label={label} onPress={switchLanguage} />
      ) : (
        <TextLink plain label={label} onPress={switchLanguage} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md },
});

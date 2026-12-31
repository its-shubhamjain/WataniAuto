import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import photo from '@/assets/images/auth.jpg';
import { usePreferences, type Language } from '@/shared/i18n/preferences';
import { spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Logo } from '@/shared/ui/atoms/logo';
import { PhotoBackdrop } from '@/shared/ui/molecules/photo-backdrop';
import { LanguageOptions } from '@/shared/ui/organisms/language-options';
import { Screen } from '@/shared/ui/organisms/screen';

export function LanguageScreen() {
  const { t } = useTranslation();
  const savedLanguage = usePreferences((state) => state.language);
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const [selected, setSelected] = useState<Language>(savedLanguage);

  return (
    <Screen width="form" backdrop={<PhotoBackdrop source={photo} look="blurred" />}>
      <View style={styles.welcome}>
        <AppText variant="title" align="center">
          {t('language.welcome')}
        </AppText>
        <Logo height={44} />
      </View>
      <View style={styles.choice}>
        <AppText variant="heading" accessibilityRole="header">
          {t('language.title')}
        </AppText>
        <LanguageOptions selected={selected} onSelect={setSelected} />
        {/* Saving the choice opens the rest of the app: see the guards in the root layout. */}
        <Button label={t('language.next')} onPress={() => chooseLanguage(selected)} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  welcome: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm, paddingBottom: spacing.xxl },
  choice: { gap: spacing.sm, paddingBottom: spacing.xl },
});

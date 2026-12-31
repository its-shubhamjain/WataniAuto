import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import photo from '@/assets/images/auth.jpg';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Logo } from '@/shared/ui/atoms/logo';
import { PhotoBackdrop } from '@/shared/ui/molecules/photo-backdrop';

/** The design's splash. The system's own splash can only show an icon on a plain colour, so this follows it. */
export function WelcomeSplash() {
  const { t } = useTranslation();
  return (
    <View style={styles.page}>
      <PhotoBackdrop source={photo} look="blurred" />
      <AppText variant="title" tone="secondary" align="center">
        {t('language.welcome')}
      </AppText>
      <Logo height={44} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.background,
  },
});

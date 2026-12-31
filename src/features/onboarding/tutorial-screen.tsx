import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import one from '@/assets/images/onboarding-1.jpg';
import three from '@/assets/images/onboarding-2.jpg';
import two from '@/assets/images/onboarding-3.jpg';
import { usePreferences } from '@/shared/i18n/preferences';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { TextLink } from '@/shared/ui/atoms/text-link';
import { PhotoBackdrop, type PhotoCrop } from '@/shared/ui/molecules/photo-backdrop';
import { BrandBar } from '@/shared/ui/organisms/brand-bar';
import { Screen } from '@/shared/ui/organisms/screen';

const slides = ['one', 'two', 'three'] as const;
const photos = { one, two, three };

/** Close-ups of the cars, as in the design. */
const crops: Record<(typeof slides)[number], PhotoCrop> = {
  one: { height: '151%', top: '-51%', focus: '35%' },
  two: { height: '114%', top: '-2%', focus: '47%' },
  three: { height: '169%', top: '-52%', focus: '53%' },
};

export function TutorialScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const finishTutorial = usePreferences((state) => state.finishTutorial);
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const isLast = index === slides.length - 1;

  const finish = () => {
    finishTutorial();
    router.replace('/login');
  };

  return (
    <Screen width="form" header={<BrandBar />} backdrop={<PhotoBackdrop source={photos[slide]} look="top" crop={crops[slide]} />}>
      <View style={styles.body}>
        <AppText variant="title" accessibilityRole="header" align="center">
          {t(`tutorial.${slide}.title`)}
        </AppText>
        <AppText variant="bodyLarge" tone="secondary" align="center">
          {t(`tutorial.${slide}.body`)}
        </AppText>
        <View style={styles.dots}>
          {slides.map((name, position) => (
            <View key={name} style={[styles.dot, position === index && styles.activeDot]} />
          ))}
        </View>
        <Button
          label={isLast ? t('auth.login') : t('tutorial.next')}
          onPress={isLast ? finish : () => setIndex(index + 1)}
        />
        {/* The last slide has no Skip in the design. The empty space keeps the button in place. */}
        <View style={styles.skip}>
          {isLast ? null : <TextLink plain label={t('tutorial.skip')} onPress={finish} />}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, justifyContent: 'flex-end', gap: spacing.md },
  skip: { minHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xs },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.textMuted },
  activeDot: { width: 16, backgroundColor: colors.text },
});

import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';

import { brandLogos } from './brand-logos';
import { CarPhoto } from './car-photo';
import type { CarModel } from './catalogue-repository';

const MIN_HEIGHT = 720;
/** Below this the title is smaller and closer to the header, so that it stays above the roof of the car. */
const FULL_TITLE_HEIGHT = 760;

type FeaturedHeroProps = PropsWithChildren<{ model: CarModel; topInset: number }>;

/**
 * The featured car across the whole width of Home. `topInset` is the part that lies behind the header.
 * `children` cover the photo, and replace the name and the buttons.
 */
export function FeaturedHero({ model, topInset, children }: FeaturedHeroProps) {
  const { t } = useTranslation();
  const { text } = useFormat();
  const router = useRouter();
  const window = useWindowDimensions();
  const brand = text(model.brandName);
  const name = `${brand} ${model.name}`;
  const params = { modelId: model.id };
  const logo = brandLogos[model.brandId];
  const openDetails = () => router.push({ pathname: '/models/[modelId]', params });
  // 16:9 as in the design, but never taller than the window, so the buttons show without scrolling.
  const height = Math.max(MIN_HEIGHT, Math.min((window.width * 9) / 16, window.height));
  const isCompact = height < FULL_TITLE_HEIGHT;
  const variant = isCompact ? 'display' : 'hero';
  const isCovered = Boolean(children);

  return (
    <View style={{ minHeight: height }}>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={name}
        aria-hidden={isCovered}
        disabled={isCovered}
        tabIndex={isCovered ? -1 : 0}
        onPress={openDetails}
        style={StyleSheet.absoluteFill}>
        <CarPhoto url={model.imageUrl} name={name} height="100%" />
      </Pressable>
      {children ?? (
        <>
          <View style={[styles.overlay, styles.title, { top: topInset + (isCompact ? spacing.md : spacing.xl) }]}>
            {logo ? <Image source={logo} contentFit="contain" style={styles.logo} /> : null}
            <AppText variant={variant}>{brand}</AppText>
            <View style={styles.divider} />
            <AppText variant={variant}>{model.name}</AppText>
          </View>
          <View style={[styles.overlay, styles.actions]}>
            <Button kind="glass" size="large" label={t('models.details')} onPress={openDetails} />
            <Button
              size="large"
              label={t('models.reserve')}
              onPress={() => router.push({ pathname: '/reserve/[modelId]', params })}
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', start: 0, end: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  title: { gap: spacing.md, pointerEvents: 'none' },
  logo: { width: 56, height: 50 },
  divider: { width: 2, height: 50, backgroundColor: colors.text },
  actions: { bottom: 30, gap: spacing.md, pointerEvents: 'box-none' },
});

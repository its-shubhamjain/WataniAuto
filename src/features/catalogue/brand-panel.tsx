import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { glassSheet } from '@/shared/theme/glass';
import { colors, layout, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Icon } from '@/shared/ui/atoms/icon';
import { Message } from '@/shared/ui/molecules/message';

import { carCutouts } from './car-cutouts';
import { BODY_TYPES, type Brand, type CarModel } from './catalogue-repository';
import { filterModels } from './filter-models';

type BrandPanelProps = {
  brand: Brand;
  models: CarModel[];
  /** The part that lies behind the header. */
  topInset: number;
  onEnter: () => void;
  onLeave: () => void;
};

/** The cars of one brand, grouped by body type, on glass over the photo on Home. */
export function BrandPanel({ brand, models, topInset, onEnter, onLeave }: BrandPanelProps) {
  const { t } = useTranslation();
  const { text } = useFormat();
  const isDesktop = useBreakpoint() === 'desktop';
  const cars = filterModels(models, { brand: brand.id });

  return (
    <View
      role="region"
      aria-label={text(brand.name)}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      style={[styles.panel, isDesktop && styles.desktop, { paddingTop: topInset + 37 }]}>
      {cars.length === 0 ? <Message icon="car-off" text={t('models.emptyBrand')} /> : null}
      {BODY_TYPES.map((type) => {
        const group = filterModels(cars, { type });
        if (group.length === 0) return null;
        return (
          <View key={type} style={styles.group}>
            <View style={styles.heading}>
              <AppText variant="title" accessibilityRole="header" style={styles.title}>
                {t(`models.${type}`)}
              </AppText>
              <View style={styles.line} />
            </View>
            <View style={styles.cars}>
              {group.map((model) => (
                <CarTile key={model.id} model={model} brandName={text(brand.name)} />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function CarTile({ model, brandName }: { model: CarModel; brandName: string }) {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  const cutout = carCutouts[model.id];

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${brandName} ${model.name}`}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={() => router.push({ pathname: '/models/[modelId]', params: { modelId: model.id } })}
      style={[styles.tile, hovered && styles.highlight]}>
      <View style={styles.picture}>
        {cutout ? (
          <Image source={cutout} contentFit="contain" style={StyleSheet.absoluteFill} />
        ) : model.imageUrl ? (
          <Image source={{ uri: model.imageUrl }} contentFit="cover" style={[StyleSheet.absoluteFill, styles.photo]} />
        ) : (
          <Icon name="car-side" size={56} color={colors.textMuted} />
        )}
      </View>
      <AppText variant="heading" align="center" numberOfLines={1} style={styles.name}>
        {model.name}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: { ...glassSheet, flexGrow: 1, gap: 28, paddingBottom: spacing.xl, paddingHorizontal: spacing.xxl },
  desktop: { paddingHorizontal: layout.siteGutter },
  group: { gap: spacing.xs },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { minWidth: 124 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  // The tiles start 4 outside the heading, as in the design, so the pictures line up with it.
  cars: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 44, rowGap: spacing.xs, marginHorizontal: -4 },
  tile: {
    width: 160,
    height: 120,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingBottom: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: radius.web,
  },
  highlight: { borderColor: colors.glassBorder, backgroundColor: colors.tile, boxShadow: `0px 11px 40px ${colors.shadow}` },
  picture: { width: 120, height: 56, alignItems: 'center', justifyContent: 'center' },
  photo: { borderRadius: radius.sm },
  name: { width: '100%', textTransform: 'uppercase' },
});

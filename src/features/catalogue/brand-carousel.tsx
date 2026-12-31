import { Image } from 'expo-image';
import { useRef, useState, type ComponentRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { usePreferences } from '@/shared/i18n/preferences';
import { useFormat } from '@/shared/i18n/use-format';
import { verticalGradient } from '@/shared/theme/gradient';
import { colors, layout, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { IconButton } from '@/shared/ui/atoms/icon-button';

import { brandLogos } from './brand-logos';
import type { Brand } from './catalogue-repository';

const TILE_WIDTH = 100;
const TILE_GAP = 20;
const STEP = TILE_WIDTH + TILE_GAP;
const VISIBLE_BRANDS = 8;

type BrandCarouselProps = {
  brands: Brand[];
  /** The brand whose cars are showing. */
  activeId?: string;
  onSelect: (brandId: string) => void;
  onHover: (brandId: string) => void;
  /** The pointer moved onto the row or off it. */
  onEnter: () => void;
  onLeave: () => void;
};

/** One row of brand logos for the website header, with an arrow at each end. */
export function BrandCarousel({ brands, activeId, onSelect, onHover, onEnter, onLeave }: BrandCarouselProps) {
  const { t } = useTranslation();
  const isDesktop = useBreakpoint() === 'desktop';
  const isArabic = usePreferences((state) => state.language) === 'ar';
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);
  const [position, setPosition] = useState(0);
  const [width, setWidth] = useState(0);

  const end = Math.max(0, brands.length * STEP - width);
  const move = (direction: 1 | -1) => {
    const page = Math.max(1, Math.floor(width / STEP)) * STEP;
    const next = Math.min(end, Math.max(0, position + direction * page));
    // Browsers count the scroll position of an Arabic row from zero downwards.
    scroller.current?.scrollTo({ x: Platform.OS === 'web' && isArabic ? -next : next, animated: true });
  };

  return (
    <View onPointerEnter={onEnter} onPointerLeave={onLeave} style={[styles.row, isDesktop && styles.desktop]}>
      <IconButton
        directional
        icon="chevron-double-left"
        label={t('home.previousBrands')}
        disabled={position <= 1}
        onPress={() => move(-1)}
      />
      <ScrollView
        ref={scroller}
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        onScroll={(event) => setPosition(Math.abs(event.nativeEvent.contentOffset.x))}
        style={styles.scroller}>
        {brands.map((brand) => (
          <BrandTile
            key={brand.id}
            brand={brand}
            active={brand.id === activeId}
            onHover={() => onHover(brand.id)}
            onPress={() => onSelect(brand.id)}
          />
        ))}
      </ScrollView>
      <IconButton
        directional
        icon="chevron-double-right"
        label={t('home.moreBrands')}
        disabled={position >= end - 1}
        onPress={() => move(1)}
      />
    </View>
  );
}

type BrandTileProps = { brand: Brand; active: boolean; onHover: () => void; onPress: () => void };

function BrandTile({ brand, active, onHover, onPress }: BrandTileProps) {
  const { text } = useFormat();
  const [hovered, setHovered] = useState(false);
  const logo = brandLogos[brand.id];

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={text(brand.name)}
      aria-current={active ? 'true' : undefined}
      onHoverIn={() => {
        setHovered(true);
        onHover();
      }}
      onHoverOut={() => setHovered(false)}
      onPress={onPress}
      style={[styles.tile, (hovered || active) && styles.highlight]}>
      {logo ? (
        <Image source={logo} contentFit="contain" style={styles.logo} />
      ) : (
        <AppText variant="title">{brand.name.en.charAt(0)}</AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: layout.brandRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.xxl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  desktop: { paddingHorizontal: layout.siteGutter },
  scroller: { flexGrow: 0, flexShrink: 1, width: VISIBLE_BRANDS * STEP },
  tile: {
    width: TILE_WIDTH,
    height: layout.brandRowHeight - 1,
    marginHorizontal: TILE_GAP / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  highlight: { ...verticalGradient(colors.brandHighlight, colors.tile), borderBottomColor: colors.text },
  logo: { width: 68, height: 35 },
});

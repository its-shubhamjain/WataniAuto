import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { colors, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';

import { brandLogos } from './brand-logos';
import type { Brand } from './catalogue-repository';

export function BrandGrid({ brands }: { brands: Brand[] }) {
  const { text } = useFormat();
  const router = useRouter();
  const isMobile = useBreakpoint() === 'mobile';

  return (
    <View style={styles.grid}>
      {brands.map((brand) => (
        <Pressable
          key={brand.id}
          accessibilityRole="link"
          accessibilityLabel={text(brand.name)}
          onPress={() => router.push({ pathname: '/models', params: { brand: brand.id } })}
          style={[styles.item, { width: isMobile ? '21%' : 120 }]}>
          <View style={styles.tile}>
            {brandLogos[brand.id] ? (
              <Image source={brandLogos[brand.id]} contentFit="contain" style={styles.logo} />
            ) : (
              <AppText variant="title">{brand.name.en.charAt(0)}</AppText>
            )}
          </View>
          <AppText variant="caption" align="center" numberOfLines={1}>
            {text(brand.name)}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, justifyContent: 'flex-start' },
  item: { alignItems: 'center', gap: spacing.xs / 2, flexGrow: 0 },
  tile: {
    width: '100%',
    aspectRatio: 1,
    maxHeight: 88,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  logo: { width: '64%', height: '64%' },
});

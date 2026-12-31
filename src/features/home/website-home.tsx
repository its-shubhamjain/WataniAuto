import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { BrandCarousel } from '@/features/catalogue/brand-carousel';
import { BrandPanel } from '@/features/catalogue/brand-panel';
import { useBrands, useModels } from '@/features/catalogue/catalogue-queries';
import { FeaturedHero } from '@/features/catalogue/featured-hero';
import { AppScreen } from '@/features/shell/app-screen';
import { layout } from '@/shared/theme/tokens';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { useBrandPreview } from './use-brand-preview';

const HEADER_HEIGHT = layout.siteNavHeight + layout.brandRowHeight;

/**
 * Home on wide screens: the brands in the header, the featured car behind it, then the footer.
 * The cars of a brand cover the photo while the pointer is on it, or always when the address names it with `brandId`.
 */
export function WebsiteHome({ brandId }: { brandId?: string }) {
  const router = useRouter();
  const brands = useBrands();
  const models = useModels();
  const preview = useBrandPreview();
  const brand = brands.data?.find((entry) => entry.id === (preview.previewId ?? brandId));

  const select = (id: string) => {
    preview.closeNow();
    if (brandId) router.setParams({ brand: id });
    else router.push({ pathname: '/models', params: { brand: id } });
  };

  return (
    <AppScreen
      headerRow={
        <BrandCarousel
          brands={brands.data ?? []}
          activeId={brand?.id}
          onSelect={select}
          onHover={preview.open}
          onEnter={preview.keep}
          onLeave={preview.close}
        />
      }
      hero={
        <View style={!models.data && styles.pending}>
          <QueryView query={models}>
            {(all) => {
              const featured = all.find((model) => model.featured);
              const panel = brand ? (
                <BrandPanel
                  brand={brand}
                  models={all}
                  topInset={HEADER_HEIGHT}
                  onEnter={preview.keep}
                  onLeave={preview.close}
                />
              ) : null;
              if (!featured) return panel;
              return (
                <FeaturedHero model={featured} topInset={HEADER_HEIGHT}>
                  {panel}
                </FeaturedHero>
              );
            }}
          </QueryView>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  // Keeps the spinner, or the message when loading fails, clear of the header.
  pending: { minHeight: 720, paddingTop: HEADER_HEIGHT },
});

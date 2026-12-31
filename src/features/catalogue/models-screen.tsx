import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { WebsiteHome } from '@/features/home/website-home';
import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { Grid } from '@/shared/ui/atoms/grid';
import { Chip } from '@/shared/ui/molecules/chip';
import { Message } from '@/shared/ui/molecules/message';
import { SectionHeader } from '@/shared/ui/molecules/section-header';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { useBrands, useModels } from './catalogue-queries';
import { BODY_TYPES } from './catalogue-repository';
import { filterModels, parseBodyType } from './filter-models';
import { ModelCard } from './model-card';

export function ModelsScreen() {
  const isWide = useBreakpoint() !== 'mobile';
  const { type, brand } = useLocalSearchParams<{ type?: string; brand?: string }>();
  const brands = useBrands();
  // A brand on its own has its own design on wide screens. A brand id from an old link may not exist.
  const isKnown = !brands.data || brands.data.some((entry) => entry.id === brand);
  return isWide && brand && !parseBodyType(type) && isKnown ? <WebsiteHome brandId={brand} /> : <ModelList />;
}

function ModelList() {
  const { t } = useTranslation();
  const { text } = useFormat();
  const router = useRouter();
  // The filter lives in the URL, so it survives a refresh and can be shared.
  const params = useLocalSearchParams<{ type?: string; brand?: string }>();
  const type = parseBodyType(params.type);
  const models = useModels();
  const brand = useBrands().data?.find((entry) => entry.id === params.brand);

  return (
    <AppScreen title={brand ? text(brand.name) : t('models.title')} showBack backBesideTitle>
      <View style={styles.filters}>
        <Chip label={t('models.all')} selected={!type} onPress={() => router.setParams({ type: undefined })} />
        {BODY_TYPES.map((bodyType) => (
          <Chip
            key={bodyType}
            label={t(`models.${bodyType}`)}
            selected={type === bodyType}
            onPress={() => router.setParams({ type: bodyType })}
          />
        ))}
      </View>
      <QueryView query={models}>
        {(all) => {
          const visible = filterModels(all, { type, brand: params.brand });
          if (visible.length === 0) return <Message icon="car-off" text={t('models.empty')} />;
          return BODY_TYPES.map((bodyType) => {
            const group = visible.filter((model) => model.bodyType === bodyType);
            if (group.length === 0) return null;
            return (
              <View key={bodyType} style={styles.group}>
                <SectionHeader title={t(`models.${bodyType}`)} />
                <Grid>
                  {group.map((model) => (
                    <ModelCard key={model.id} model={model} />
                  ))}
                </Grid>
              </View>
            );
          });
        }}
      </QueryView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  group: { gap: spacing.sm },
});

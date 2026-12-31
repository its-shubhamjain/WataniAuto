import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { colors, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';
import { InfoRow } from '@/shared/ui/molecules/info-row';
import { Message } from '@/shared/ui/molecules/message';
import { SectionHeader } from '@/shared/ui/molecules/section-header';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { CarPhoto } from './car-photo';
import { useModel } from './catalogue-queries';
import type { CarModel } from './catalogue-repository';

export function ModelDetailScreen() {
  const { t } = useTranslation();
  const { modelId } = useLocalSearchParams<{ modelId: string }>();
  const model = useModel(modelId);

  return (
    <AppScreen
      title={model.data?.name ?? t('models.title')}
      showBack
      backBesideTitle
      parent={{ title: t('models.title'), href: '/models' }}>
      <QueryView query={model}>
        {(data) => (data ? <ModelDetail model={data} /> : <Message icon="car-off" text={t('state.gone')} />)}
      </QueryView>
    </AppScreen>
  );
}

function ModelDetail({ model }: { model: CarModel }) {
  const { t } = useTranslation();
  const { text, price } = useFormat();
  const router = useRouter();
  const isWide = useBreakpoint() !== 'mobile';
  const name = `${text(model.brandName)} ${model.name}`;
  const facts = [
    { label: t('models.engine'), value: text(model.engine) },
    { label: t('models.transmission'), value: text(model.transmission) },
    { label: t('models.fuel'), value: text(model.fuel) },
    { label: t('models.price'), value: price(model.price) },
  ];

  return (
    <View style={[styles.columns, isWide && styles.wide]}>
      <View style={[styles.column, isWide && styles.main]}>
        <Card style={styles.photo}>
          <CarPhoto url={model.imageUrl} name={name} height={isWide ? 420 : 240} />
        </Card>
        <Card style={styles.facts}>
          {facts.map(({ label, value }) => (
            <View key={label} style={styles.fact}>
              <AppText tone="secondary" align="center">
                {label}
              </AppText>
              <AppText variant="bodyLarge" align="center">
                {value}
              </AppText>
            </View>
          ))}
        </Card>
        <Button
          label={t('models.reserve')}
          onPress={() => router.push({ pathname: '/reserve/[modelId]', params: { modelId: model.id } })}
        />
        <AppText variant="caption" tone="muted">
          {t('models.reserveFee', { price: price(model.reserveFee) })}
        </AppText>
        <AppText variant="bodyLarge" tone="secondary">
          {text(model.description)}
        </AppText>
        <SectionHeader title={t('models.colours')} />
        <View style={styles.colours}>
          {model.colours.map((colour) => (
            <View key={colour.name.en} style={styles.colour}>
              <View style={[styles.swatch, { backgroundColor: colour.hex }]} />
              <AppText>{text(colour.name)}</AppText>
            </View>
          ))}
        </View>
      </View>
      <View style={[styles.column, isWide && styles.side]}>
        <SectionHeader title={t('models.specs')} />
        <Card>
          {model.specs.map((spec) => (
            <InfoRow key={spec.label.en} label={text(spec.label)} value={text(spec.value)} />
          ))}
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  columns: { gap: spacing.md },
  wide: { flexDirection: 'row', alignItems: 'flex-start' },
  column: { gap: spacing.md },
  main: { flex: 3 },
  side: { flex: 2 },
  photo: { padding: 0 },
  facts: { flexDirection: 'row', flexWrap: 'wrap' },
  fact: { flexGrow: 1, flexBasis: 130 },
  colours: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  colour: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  swatch: { width: 24, height: 24, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
});

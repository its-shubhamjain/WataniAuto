import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { spacing } from '@/shared/theme/tokens';
import { Card } from '@/shared/ui/atoms/card';

import { CarCover } from './car-cover';
import type { CarModel } from './catalogue-repository';
import { ReserveBar } from './reserve-bar';

export function ModelCard({ model }: { model: CarModel }) {
  const { t } = useTranslation();
  const { text, price } = useFormat();
  const router = useRouter();
  const name = `${text(model.brandName)} ${model.name}`;

  return (
    <Card style={styles.card}>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={name}
        onPress={() => router.push({ pathname: '/models/[modelId]', params: { modelId: model.id } })}>
        <CarCover
          url={model.imageUrl}
          name={name}
          caption={t('models.from', { price: price(model.price) })}
          height={220}
        />
      </Pressable>
      {/* Outside the link, because a button inside a link confuses screen readers. */}
      <View style={styles.reserve}>
        <ReserveBar model={model} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0, gap: 0 },
  reserve: { padding: spacing.sm },
});

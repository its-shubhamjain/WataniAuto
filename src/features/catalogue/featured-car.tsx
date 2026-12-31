import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { colors, radius, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Card } from '@/shared/ui/atoms/card';

import { CarPhoto } from './car-photo';
import type { CarModel } from './catalogue-repository';
import { ReserveBar } from './reserve-bar';

/** The large car on Home on phones. Wide screens use FeaturedHero. Its controls lie over the photo, beside the link and not inside it. */
export function FeaturedCar({ model }: { model: CarModel }) {
  const { text } = useFormat();
  const router = useRouter();
  const brand = text(model.brandName);
  const name = `${brand} ${model.name}`;
  const openDetails = () => router.push({ pathname: '/models/[modelId]', params: { modelId: model.id } });

  return (
    <Card style={styles.card}>
      <Pressable accessibilityRole="link" accessibilityLabel={name} onPress={openDetails}>
        <CarPhoto url={model.imageUrl} name={name} height={240} />
      </Pressable>
      <View style={[styles.overlay, styles.top]}>
        <AppText variant="heading">{brand}</AppText>
        <View style={styles.chip}>
          <AppText>{model.name}</AppText>
        </View>
      </View>
      <View style={[styles.overlay, styles.bottom]}>
        <View style={styles.reserve}>
          <ReserveBar model={model} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0 },
  overlay: {
    position: 'absolute',
    start: 0,
    end: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.sm,
  },
  top: { top: 0, pointerEvents: 'none' },
  bottom: { bottom: 0, pointerEvents: 'box-none' },
  chip: { paddingHorizontal: spacing.xs, borderRadius: radius.web, backgroundColor: colors.primaryEnd },
  reserve: { flex: 1, backgroundColor: colors.shadeMiddle },
});

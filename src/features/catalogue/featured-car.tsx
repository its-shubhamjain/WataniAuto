import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { colors, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';

import { CarPhoto } from './car-photo';
import type { CarModel } from './catalogue-repository';
import { ReserveBar } from './reserve-bar';

/** The large car on Home. Its controls lie over the photo, beside the link and not inside it. */
export function FeaturedCar({ model }: { model: CarModel }) {
  const { t } = useTranslation();
  const { text } = useFormat();
  const router = useRouter();
  const isWide = useBreakpoint() !== 'mobile';
  const brand = text(model.brandName);
  const name = `${brand} ${model.name}`;
  const params = { modelId: model.id };
  const openDetails = () => router.push({ pathname: '/models/[modelId]', params });

  return (
    <Card style={styles.card}>
      <Pressable accessibilityRole="link" accessibilityLabel={name} onPress={openDetails}>
        <CarPhoto url={model.imageUrl} name={name} height={isWide ? 480 : 240} />
      </Pressable>
      <View style={[styles.overlay, styles.top, isWide && styles.wide]}>
        <AppText variant={isWide ? 'display' : 'heading'}>{brand}</AppText>
        <View style={styles.chip}>
          <AppText variant={isWide ? 'title' : 'body'}>{model.name}</AppText>
        </View>
      </View>
      <View style={[styles.overlay, styles.bottom, isWide && styles.wide]}>
        {isWide ? (
          <>
            <Button kind="secondary" label={t('models.details')} onPress={openDetails} />
            <Button
              label={t('models.reserve')}
              onPress={() => router.push({ pathname: '/reserve/[modelId]', params })}
            />
          </>
        ) : (
          <View style={styles.reserve}>
            <ReserveBar model={model} />
          </View>
        )}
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
  wide: { justifyContent: 'center', paddingVertical: spacing.md },
  chip: { paddingHorizontal: spacing.xs, borderRadius: radius.web, backgroundColor: colors.primaryEnd },
  reserve: { flex: 1, backgroundColor: colors.shadeMiddle },
});

import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { colors, radius, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { DirectionalIcon } from '@/shared/ui/atoms/icon';

import type { CarModel } from './catalogue-repository';

export function ReserveBar({ model }: { model: CarModel }) {
  const { t } = useTranslation();
  const { price } = useFormat();
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${t('models.reserve')}, ${model.name}`}
      onPress={() => router.push({ pathname: '/reserve/[modelId]', params: { modelId: model.id } })}
      style={({ pressed }) => [styles.bar, pressed && styles.pressed]}>
      <AppText style={styles.label}>{t('models.reserve')}</AppText>
      <AppText variant="caption">{price(model.reserveFee)}</AppText>
      <DirectionalIcon name="chevron-double-right" size={16} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.fieldBorder,
    borderRadius: radius.web,
    backgroundColor: colors.tile,
  },
  pressed: { opacity: 0.7 },
  label: { flex: 1 },
});

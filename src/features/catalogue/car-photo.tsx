import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View, type DimensionValue } from 'react-native';

import { verticalGradient } from '@/shared/theme/gradient';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Icon } from '@/shared/ui/atoms/icon';

type CarPhotoProps = { url: string | null; name: string; height?: DimensionValue; hasStrip?: boolean };

export function CarPhoto({ url, name, height = 180, hasStrip = false }: CarPhotoProps) {
  const { t } = useTranslation();
  if (url) {
    return <Image source={{ uri: url }} accessibilityLabel={name} contentFit="cover" transition={200} style={{ height }} />;
  }
  return (
    <View style={[styles.placeholder, hasStrip && styles.aboveStrip, { height }]}>
      <Icon name="car-side" size={96} color={colors.textMuted} />
      <AppText variant="caption" tone="muted">
        {t('models.photoPending')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    backgroundColor: colors.photoTop,
    ...verticalGradient(colors.photoTop, colors.surfaceEnd),
  },
  // Keeps the text clear of the car's name on the lower edge.
  aboveStrip: { paddingTop: 0, paddingBottom: spacing.xxl },
});

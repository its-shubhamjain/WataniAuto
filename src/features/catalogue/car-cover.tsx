import { StyleSheet, View } from 'react-native';

import { verticalGradient } from '@/shared/theme/gradient';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';

import { CarPhoto } from './car-photo';

type CarCoverProps = { url: string | null; name: string; caption?: string; height: number };

/** A car photo with its name on the lower edge. */
export function CarCover({ url, name, caption, height }: CarCoverProps) {
  return (
    <View>
      <CarPhoto url={url} name={name} height={height} hasStrip />
      <View style={styles.strip}>
        <AppText variant="heading">{name}</AppText>
        {caption ? <AppText tone="secondary">{caption}</AppText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    position: 'absolute',
    bottom: 0,
    start: 0,
    end: 0,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.xs,
    ...verticalGradient('rgba(24, 27, 32, 0)', colors.shadeBottom),
  },
});

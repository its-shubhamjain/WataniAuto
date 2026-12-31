import { Image } from 'expo-image';
import { StyleSheet, View, type DimensionValue } from 'react-native';

import { isRightToLeft } from '@/shared/i18n/is-right-to-left';
import { verticalGradient } from '@/shared/theme/gradient';
import { colors } from '@/shared/theme/tokens';

/** Which part of a photo to show: its size and position, measured against the space it fills. */
export type PhotoCrop = { height: DimensionValue; top: DimensionValue; focus: `${number}%` };

type PhotoBackdropProps = { source: number; look?: 'full' | 'blurred' | 'top'; crop?: PhotoCrop };

/**
 * A decorative photo behind a page, shaded so that text on it stays readable.
 * "full" keeps its subject on the start side, clear of a panel at the end side.
 * "blurred" is mirrored, as in the phone design. "top" is sharp above and a blurred copy of the photo below.
 */
export function PhotoBackdrop({ source, look = 'full', crop }: PhotoBackdropProps) {
  if (look === 'blurred') {
    return (
      <View aria-hidden style={styles.frame}>
        <Image source={source} contentFit="cover" blurRadius={12} style={styles.mirrored} />
        <View style={styles.sand} />
        <View style={[StyleSheet.absoluteFill, styles.lightShade]} />
      </View>
    );
  }

  if (look === 'top') {
    return (
      <View aria-hidden style={styles.frame}>
        <Image source={source} contentFit="cover" blurRadius={40} style={styles.spill} />
        <View style={[StyleSheet.absoluteFill, styles.spillShade]} />
        <View style={styles.topFrame}>
          <Image
            source={source}
            contentFit="cover"
            contentPosition={crop ? { left: crop.focus, top: '50%' } : 'center'}
            style={crop ? [styles.cropped, { height: crop.height, top: crop.top }] : StyleSheet.absoluteFill}
          />
          <View style={[StyleSheet.absoluteFill, styles.topShade]} />
        </View>
      </View>
    );
  }

  return (
    <View aria-hidden style={[styles.frame, styles.alignEnd]}>
      <View style={[styles.wide, !isRightToLeft() && styles.flipped]}>
        <Image source={source} contentFit="cover" style={StyleSheet.absoluteFill} />
      </View>
      <View style={[StyleSheet.absoluteFill, styles.shade]} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  // Continues the desert below the raised photo, without a line where the photo ends.
  sand: {
    position: 'absolute',
    start: 0,
    end: 0,
    top: '62%',
    bottom: 0,
    ...verticalGradient(colors.photoSandClear, `${colors.photoSand} 65%`, colors.photoSand),
  },
  // Wider than the frame, because a blur fades at its edges. Raised, so the car sits above the form.
  mirrored: { position: 'absolute', start: -32, end: -32, top: '-14%', bottom: '10%', transform: [{ scaleX: -1 }] },
  spill: { position: 'absolute', inset: -64 },
  // Wider than the page towards the start, which moves the subject away from the end side.
  // Aligned by the layout, because `end` does not follow Arabic on the web.
  alignEnd: { alignItems: 'flex-end' },
  wide: { height: '100%', width: '114%' },
  flipped: { transform: [{ scaleX: -1 }] },
  topFrame: { position: 'absolute', start: 0, end: 0, top: 0, height: '53%', overflow: 'hidden' },
  cropped: { position: 'absolute', start: 0, width: '100%' },
  shade: verticalGradient(colors.shadeTop, colors.shadeMiddle, colors.shadeBottom),
  lightShade: verticalGradient(colors.shadeTop, colors.shadeMiddle, colors.shadeForm),
  spillShade: { backgroundColor: colors.shadeForm },
  topShade: verticalGradient(colors.shadeMiddle, colors.clear, colors.clear),
});

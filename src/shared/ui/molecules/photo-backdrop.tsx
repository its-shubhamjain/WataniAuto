import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { verticalGradient } from '@/shared/theme/gradient';
import { colors } from '@/shared/theme/tokens';

type PhotoBackdropProps = { source: number; look?: 'full' | 'blurred' | 'top'; mirrored?: boolean };

/**
 * A decorative photo behind a page, shaded so that text on it stays readable. "top" fades into the page.
 * "mirrored" flips it left to right.
 */
export function PhotoBackdrop({ source, look = 'full', mirrored = false }: PhotoBackdropProps) {
  const isBlurred = look === 'blurred';
  const isTop = look === 'top';
  return (
    <View aria-hidden style={[styles.frame, isTop && styles.topFrame]}>
      <Image
        source={source}
        contentFit="cover"
        blurRadius={isBlurred ? 12 : 0}
        style={[isBlurred ? styles.blurred : StyleSheet.absoluteFill, mirrored && styles.mirrored]}
      />
      <View style={[StyleSheet.absoluteFill, isTop ? styles.fade : styles.shade]} />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  topFrame: { bottom: '42%' },
  // Larger than the frame, because a blur fades at its edges.
  blurred: { position: 'absolute', inset: -32 },
  mirrored: { transform: [{ scaleX: -1 }] },
  shade: verticalGradient(colors.shadeTop, colors.shadeMiddle, colors.shadeBottom),
  fade: verticalGradient(colors.shadeTop, colors.shadeTop, colors.background),
});

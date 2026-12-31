import { Platform, type ViewStyle } from 'react-native';

import { verticalGradient } from './gradient';
import { colors, spacing } from './tokens';

/** Frosted glass: blurs what is behind the view. Only browsers can do this, so phones get a flat dark panel. */
function glass(blur: number, from: string, to: string): ViewStyle {
  if (Platform.OS !== 'web') return { backgroundColor: colors.panel };
  return { ...verticalGradient(from, to), backdropFilter: `blur(${blur}px)` } as ViewStyle;
}

// Figma's blur values are twice the CSS ones: 40 for the form and 30 for the bar.
export const glassPanel = glass(20, colors.glassTop, colors.glassBottom);
/** A field on the glass form. Figma gives it the same tint again, and a clearer border. */
export const glassField: ViewStyle = {
  ...verticalGradient(colors.glassTop, colors.glassBottom),
  backgroundColor: 'transparent',
  borderColor: colors.glassBorder,
};
/** The thicker border takes its extra width from the padding, so the text does not move. */
export const glassFieldInvalid: ViewStyle = {
  borderWidth: 2,
  borderColor: colors.errorFill,
  paddingHorizontal: spacing.sm - 1,
};
export const glassBar: ViewStyle = { ...glass(15, colors.glassTop, colors.glassClear), boxShadow: `0px 12px 44px ${colors.shadow}` };

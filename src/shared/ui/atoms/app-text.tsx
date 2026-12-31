import { use } from 'react';
import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { usePreferences } from '@/shared/i18n/preferences';
import { OnGlass } from '@/shared/theme/on-glass';
import { colors, radius, spacing, typography } from '@/shared/theme/tokens';

type AppTextProps = TextProps & {
  variant?: keyof typeof typography;
  tone?: 'default' | 'secondary' | 'muted' | 'error';
  align?: 'start' | 'center' | 'end';
};

export function AppText({ variant = 'body', tone = 'default', align = 'start', style, ...props }: AppTextProps) {
  const language = usePreferences((state) => state.language);
  const isLabel = use(OnGlass) && tone === 'error';
  const textAlign = toTextAlign(align, language === 'ar');
  return <Text {...props} style={[typography[variant], styles[tone], isLabel && styles.errorLabel, { textAlign }, style]} />;
}

/**
 * Native apps swap left and right by themselves in Arabic. Browsers do not, and would align an
 * English name such as "UNI-T" to the wrong side of an Arabic page.
 */
function toTextAlign(align: NonNullable<AppTextProps['align']>, isArabic: boolean) {
  if (align === 'center') return 'center';
  const swap = Platform.OS === 'web' && isArabic;
  return (align === 'start') !== swap ? 'left' : 'right';
}

const styles = StyleSheet.create({
  default: { color: colors.text },
  secondary: { color: colors.textSecondary },
  muted: { color: colors.textMuted },
  error: { color: colors.errorText },
  errorLabel: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs / 2,
    borderRadius: radius.web,
    color: colors.text,
    backgroundColor: colors.errorFill,
  },
});

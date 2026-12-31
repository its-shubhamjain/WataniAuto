import { use, useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { glassField, glassFieldInvalid } from '@/shared/theme/glass';
import { OnGlass } from '@/shared/theme/on-glass';
import { colors, layout, radius, spacing, typography } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';

import { AppText } from '../atoms/app-text';
import { ErrorCallout } from '../atoms/error-callout';
import { TextLink } from '../atoms/text-link';

type TextFieldProps = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label: string;
  error?: string;
  /** Marks the field as wrong without a message of its own. */
  invalid?: boolean;
  /** Keeps the message under the field where a callout would cover the field beside it. */
  errorBelow?: boolean;
  prefix?: string;
  /** Hides the value and offers a button to reveal it. */
  secret?: { showLabel: string; hideLabel: string };
};

export function TextField({ label, error, invalid = false, errorBelow = false, prefix, secret, ...input }: TextFieldProps) {
  const onGlass = use(OnGlass);
  const isDesktop = useBreakpoint() === 'desktop';
  const hasCallout = onGlass && isDesktop && !errorBelow;
  const isInvalid = invalid || error !== undefined;
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <View style={styles.field}>
      <AppText variant="caption">{label}</AppText>
      <View style={[styles.box, onGlass && glassField, focused && styles.focused, isInvalid && (onGlass ? glassFieldInvalid : styles.invalid)]}>
        {error && hasCallout ? <ErrorCallout message={error} /> : null}
        {prefix ? <AppText variant="bodyLarge">{prefix}</AppText> : null}
        <TextInput
          accessibilityLabel={label}
          autoCapitalize="none"
          autoCorrect={false}
          placeholderTextColor={onGlass ? colors.textSecondary : colors.textMuted}
          {...input}
          secureTextEntry={secret !== undefined && !revealed}
          onFocus={(event) => {
            setFocused(true);
            input.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            input.onBlur?.(event);
          }}
          style={styles.input}
        />
        {secret ? (
          <TextLink
            label={revealed ? secret.hideLabel : secret.showLabel}
            onPress={() => setRevealed((current) => !current)}
          />
        ) : null}
      </View>
      {error && !hasCallout ? (
        <AppText variant="caption" tone="error" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs / 2 },
  box: {
    height: layout.fieldHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
    borderColor: colors.fieldBorder,
    borderRadius: radius.web,
    backgroundColor: colors.field,
  },
  focused: { borderColor: colors.text },
  invalid: { borderColor: colors.error },
  input: { ...typography.bodyLarge, lineHeight: undefined, flex: 1, minWidth: 0, color: colors.text, outlineWidth: 0 },
});

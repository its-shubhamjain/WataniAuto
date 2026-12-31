import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { colors, layout, radius, spacing, typography } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { TextLink } from '../atoms/text-link';

type TextFieldProps = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label: string;
  error?: string;
  prefix?: string;
  /** Hides the value and offers a button to reveal it. */
  secret?: { showLabel: string; hideLabel: string };
};

export function TextField({ label, error, prefix, secret, ...input }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <View style={styles.field}>
      <AppText variant="caption">{label}</AppText>
      <View style={[styles.box, focused && styles.focused, error !== undefined && styles.invalid]}>
        {prefix ? <AppText variant="bodyLarge">{prefix}</AppText> : null}
        <TextInput
          accessibilityLabel={label}
          autoCapitalize="none"
          autoCorrect={false}
          placeholderTextColor={colors.textMuted}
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
      {error ? (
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

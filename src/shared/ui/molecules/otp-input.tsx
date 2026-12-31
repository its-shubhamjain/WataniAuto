import { use, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { glassField } from '@/shared/theme/glass';
import { OnGlass } from '@/shared/theme/on-glass';
import { colors, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';

type OtpInputProps = {
  label: string;
  length: number;
  value: string;
  error?: string;
  onChange: (code: string) => void;
  onSubmit?: () => void;
};

/** One real input sits invisibly over the boxes, so paste and SMS autofill work as they do in any text field. */
export function OtpInput({ label, length, value, error, onChange, onSubmit }: OtpInputProps) {
  const input = useRef<ComponentRef<typeof TextInput>>(null);
  const onGlass = use(OnGlass);
  const [focused, setFocused] = useState(false);
  const boxes = Array.from({ length }, (_, index) => index);

  return (
    <View style={styles.wrapper}>
      <Pressable accessible={false} onPress={() => input.current?.focus()} style={styles.row}>
        {boxes.map((index) => (
          <View
            key={index}
            style={[
              styles.box,
              onGlass && glassField,
              focused && index === Math.min(value.length, length - 1) && styles.active,
              error !== undefined && styles.invalid,
            ]}>
            <AppText variant="heading">{value[index] ?? ''}</AppText>
          </View>
        ))}
        <TextInput
          ref={input}
          accessibilityLabel={label}
          autoComplete="one-time-code"
          blurOnSubmit={false}
          caretHidden
          keyboardType="number-pad"
          maxLength={length}
          onBlur={() => setFocused(false)}
          onChangeText={(text) => onChange(text.replace(/\D/g, ''))}
          onFocus={() => setFocused(true)}
          onSubmitEditing={onSubmit}
          style={styles.input}
          textContentType="oneTimeCode"
          value={value}
        />
      </Pressable>
      {error ? (
        <AppText variant="caption" tone="error" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: spacing.xs },
  // A code always reads left to right, in Arabic too.
  row: { flexDirection: 'row', gap: spacing.xs, direction: 'ltr' },
  box: {
    flex: 1,
    maxWidth: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.fieldBorder,
    borderRadius: radius.web,
    backgroundColor: colors.field,
  },
  active: { borderColor: colors.accent },
  invalid: { borderColor: colors.error },
  input: { ...StyleSheet.absoluteFill, opacity: 0 },
});

import { Pressable, StyleSheet } from 'react-native';

import { AppText } from './app-text';

type TextLinkProps = { label: string; onPress: () => void; disabled?: boolean; plain?: boolean };

export function TextLink({ label, onPress, disabled = false, plain = false }: TextLinkProps) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} hitSlop={12} onPress={onPress} style={styles.link}>
      <AppText tone={disabled ? 'muted' : 'default'} style={!disabled && !plain && styles.underline}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'center' },
  underline: { textDecorationLine: 'underline' },
});

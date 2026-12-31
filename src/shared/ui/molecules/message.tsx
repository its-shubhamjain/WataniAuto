import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { Button } from '../atoms/button';
import { Icon, type IconName } from '../atoms/icon';

type MessageProps = { icon: IconName; text: string; action?: { label: string; onPress: () => void } };

/** Full-width note for empty, error and signed-out states. */
export function Message({ icon, text, action }: MessageProps) {
  return (
    <View style={styles.message}>
      <Icon name={icon} size={40} color={colors.textMuted} />
      <AppText variant="bodyLarge" tone="secondary" align="center">
        {text}
      </AppText>
      {action ? <Button {...action} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  message: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl },
});

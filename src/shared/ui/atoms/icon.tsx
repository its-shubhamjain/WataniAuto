import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import type { ComponentProps } from 'react';
import { I18nManager, Platform, StyleSheet, View } from 'react-native';

import { colors } from '@/shared/theme/tokens';

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type IconProps = { name: IconName; size?: number; color?: string };

/** Decorative: the control around it carries the label for screen readers. */
export function Icon({ name, size = 24, color = colors.text }: IconProps) {
  return <MaterialCommunityIcons name={name} size={size} color={color} aria-hidden />;
}

/** For arrows and chevrons, which point the other way in Arabic. */
export function DirectionalIcon(props: IconProps) {
  return (
    <View style={isRightToLeft() && styles.flipped}>
      <Icon {...props} />
    </View>
  );
}

const isRightToLeft = () => (Platform.OS === 'web' ? document.documentElement.dir === 'rtl' : I18nManager.isRTL);

const styles = StyleSheet.create({ flipped: { transform: [{ scaleX: -1 }] } });

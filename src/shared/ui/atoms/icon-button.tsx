import { Pressable, StyleSheet } from 'react-native';

import { DirectionalIcon, Icon, type IconName } from './icon';

type IconButtonProps = { icon: IconName; label: string; onPress: () => void; directional?: boolean };

export function IconButton({ icon, label, onPress, directional = false }: IconButtonProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} hitSlop={8} onPress={onPress} style={styles.button}>
      {directional ? <DirectionalIcon name={icon} /> : <Icon name={icon} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
});

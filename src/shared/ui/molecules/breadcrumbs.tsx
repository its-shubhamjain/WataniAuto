import { useRouter, type Href } from 'expo-router';
import { Fragment } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { DirectionalIcon } from '../atoms/icon';
import { TextLink } from '../atoms/text-link';

export type Crumb = { title: string; href: Href };

/** The website's way back: the design uses a trail there and an arrow on phones. */
export function Breadcrumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  const router = useRouter();
  return (
    <View role="navigation" style={styles.row}>
      {trail.map(({ title, href }) => (
        <Fragment key={title}>
          <TextLink plain label={title} onPress={() => router.navigate(href)} />
          <DirectionalIcon name="chevron-right" size={18} />
        </Fragment>
      ))}
      <AppText accessibilityRole="header" style={styles.current}>
        {current}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.xs },
  current: { color: colors.accent },
});

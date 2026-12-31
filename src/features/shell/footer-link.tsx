import { Link, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { fonts } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';

type FooterLinkProps = { label: string; href?: Href; icon?: ReactNode };

/** Text, or an icon named by `label`. It is a link only when it has an `href`. */
export function FooterLink({ label, href, icon }: FooterLinkProps) {
  const [hovered, setHovered] = useState(false);
  const content = icon ?? (
    <AppText variant="heading" style={[styles.text, hovered && styles.hovered]}>
      {label}
    </AppText>
  );

  if (!href) {
    return icon ? (
      <View role="img" aria-label={label}>
        {content}
      </View>
    ) : (
      content
    );
  }
  const isWebsite = typeof href === 'string' && href.startsWith('http');
  return (
    <Link asChild href={href} target={isWebsite ? '_blank' : undefined} rel={isWebsite ? 'noopener noreferrer' : undefined}>
      <Pressable
        accessibilityLabel={label}
        hitSlop={8}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        style={styles.link}>
        {content}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'flex-start' },
  text: { fontFamily: fonts.regular },
  hovered: { textDecorationLine: 'underline' },
});

import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors, fonts } from '@/shared/theme/tokens';

import { AppText } from './app-text';

/**
 * A red box outside the start of a field, with an arrow pointing at it. Only for wide web pages with room there.
 * Laid out with rows and not `end`, because the web turns rows around in Arabic but not `end`.
 */
export function ErrorCallout({ message }: { message: string }) {
  return (
    <View style={styles.field}>
      {/* No width of its own, so everything in it hangs out past the start of the field. */}
      <View style={styles.anchor}>
        <View role="alert" style={[styles.box, fitText]}>
          <AppText variant="bodyLarge" style={styles.text}>
            {message}
          </AppText>
        </View>
        <View style={styles.arrowEdge}>
          <View style={styles.arrow} />
        </View>
        <View style={styles.gap} />
      </View>
    </View>
  );
}

// A web-only size. Without it the box would shrink to its longest word.
const fitText = { width: 'max-content' } as unknown as ViewStyle;

const styles = StyleSheet.create({
  field: { ...StyleSheet.absoluteFill, flexDirection: 'row', alignItems: 'center', pointerEvents: 'none' },
  anchor: { width: 0, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
  box: { flexShrink: 0, maxWidth: 480, paddingHorizontal: 20, paddingVertical: 16, backgroundColor: colors.errorFill },
  text: { fontFamily: fonts.medium },
  arrowEdge: { width: 0, alignItems: 'center' },
  // A square turned into a diamond. Half of it shows, 12 wide and 18 high.
  arrow: {
    width: 17,
    height: 17,
    backgroundColor: colors.errorFill,
    transform: [{ scaleY: 0.75 }, { rotate: '45deg' }],
  },
  // The arrow, the space after it and the field's own border.
  gap: { width: 34, flexShrink: 0 },
});

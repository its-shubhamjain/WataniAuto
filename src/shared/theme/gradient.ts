import { Platform, type ViewStyle } from 'react-native';

/** React Native and React Native Web spell the same CSS gradient property differently. */
function linearGradient(direction: string, stops: string[]): ViewStyle {
  const image = `linear-gradient(${direction}, ${stops.join(', ')})`;
  return Platform.OS === 'web'
    ? ({ backgroundImage: image } as ViewStyle)
    : { experimental_backgroundImage: image };
}

export const horizontalGradient = (from: string, to: string) => linearGradient('90deg', [from, to]);
export const verticalGradient = (...stops: string[]) => linearGradient('180deg', stops);

import { Platform } from 'react-native';

/**
 * Removes the plain HTML loader in public/index.html. Phones use the native splash screen instead.
 * Every page frame must call this when it mounts, or the loader stays on top of the page.
 */
export function hideWebLoader() {
  if (Platform.OS === 'web') document.getElementById('loader')?.remove();
}

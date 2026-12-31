import { reloadAppAsync } from 'expo';
import { I18nManager } from 'react-native';

import type { Language } from './preferences';

/** Native layout direction is fixed when the app starts, so a change needs one reload. */
export function applyDirection(language: Language) {
  const isRTL = language === 'ar';
  if (I18nManager.isRTL === isRTL) return;
  I18nManager.allowRTL(isRTL);
  I18nManager.forceRTL(isRTL);
  void reloadAppAsync();
}

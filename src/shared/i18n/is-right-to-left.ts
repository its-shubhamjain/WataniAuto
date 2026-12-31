import { I18nManager, Platform } from 'react-native';

export const isRightToLeft = () =>
  Platform.OS === 'web' ? document.documentElement.dir === 'rtl' : I18nManager.isRTL;

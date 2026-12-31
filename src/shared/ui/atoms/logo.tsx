import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';

import logo from '@/assets/images/logo.png';

/** The white Watani Auto logo, for dark backgrounds. */
export function Logo({ height = 28 }: { height?: number }) {
  const { t } = useTranslation();
  return (
    <Image
      source={logo}
      accessibilityLabel={t('common.appName')}
      contentFit="contain"
      style={{ height, width: (height * 190) / 30 }}
    />
  );
}

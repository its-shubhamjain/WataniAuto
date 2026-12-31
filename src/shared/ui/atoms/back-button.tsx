import { useTranslation } from 'react-i18next';

import { IconButton } from './icon-button';

export function BackButton({ onPress }: { onPress: () => void }) {
  const { t } = useTranslation();
  return <IconButton icon="arrow-left" directional label={t('auth.back')} onPress={onPress} />;
}

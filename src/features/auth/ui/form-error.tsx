import { useTranslation } from 'react-i18next';

import { AppText } from '@/shared/ui/atoms/app-text';

import type { ErrorKey } from '../auth-error';

export function FormError({ errorKey }: { errorKey?: ErrorKey }) {
  const { t } = useTranslation();
  if (!errorKey) return null;
  return (
    <AppText tone="error" accessibilityRole="alert">
      {t(errorKey)}
    </AppText>
  );
}

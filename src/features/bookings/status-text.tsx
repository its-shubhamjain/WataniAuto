import { useTranslation } from 'react-i18next';

import type { BookingStatus } from '@/domain/booking';
import { colors } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';

export function StatusText({ status }: { status: BookingStatus }) {
  const { t } = useTranslation();
  return (
    <AppText style={{ color: status === 'cancelled' ? colors.errorText : colors.success }}>
      {t(`bookings.statuses.${status}`)}
    </AppText>
  );
}

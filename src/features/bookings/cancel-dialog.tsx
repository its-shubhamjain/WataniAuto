import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { OptionCard } from '@/shared/ui/molecules/option-card';
import { Dialog } from '@/shared/ui/organisms/dialog';

import { useCancelBooking } from './booking-queries';
import { CANCEL_REASONS, type CancelReason } from './booking-repository';

type CancelDialogProps = { bookingId: string; visible: boolean; onClose: () => void };

export function CancelDialog({ bookingId, visible, onClose }: CancelDialogProps) {
  const { t } = useTranslation();
  const [reason, setReason] = useState<CancelReason>();
  const cancel = useCancelBooking(bookingId);

  return (
    <Dialog visible={visible} title={t('bookings.cancelTitle')} onClose={onClose}>
      {CANCEL_REASONS.map((option) => (
        <OptionCard
          key={option}
          label={t(`bookings.reasons.${option}`)}
          selected={reason === option}
          onPress={() => setReason(option)}
        />
      ))}
      <AppText tone="muted">{t('bookings.refund')}</AppText>
      {cancel.isError ? <AppText tone="error">{t('errors.unknown')}</AppText> : null}
      <Button
        kind="danger"
        label={t('bookings.cancelConfirm')}
        disabled={!reason || cancel.isPending}
        onPress={() => reason && cancel.mutate(reason, { onSuccess: onClose })}
      />
      <Button kind="secondary" label={t('bookings.keep')} onPress={onClose} />
    </Dialog>
  );
}

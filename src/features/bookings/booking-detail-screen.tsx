import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { bookingSteps, canCancel, DOCUMENT_TYPES, type DocumentStatuses } from '@/domain/booking';
import { CarCover } from '@/features/catalogue/car-cover';
import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { colors, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';
import { Icon } from '@/shared/ui/atoms/icon';
import { InfoRow } from '@/shared/ui/molecules/info-row';
import { Message } from '@/shared/ui/molecules/message';
import { SectionHeader } from '@/shared/ui/molecules/section-header';

import { useLiveBooking } from './booking-queries';
import type { Booking } from './booking-repository';
import { CancelDialog } from './cancel-dialog';
import { DocumentTile } from './document-tile';

export function BookingDetailScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { status } = useSession();

  return (
    <AppScreen title={t('bookings.detail')} showBack parent={{ title: t('nav.bookings'), href: '/bookings' }}>
      {status === 'signedIn' ? (
        <LiveBooking id={bookingId} />
      ) : (
        <Message
          icon="account-lock-outline"
          text={t('bookings.signIn')}
          action={{ label: t('nav.login'), onPress: () => router.push('/login') }}
        />
      )}
    </AppScreen>
  );
}

function LiveBooking({ id }: { id: string }) {
  const { t } = useTranslation();
  const live = useLiveBooking(id);
  if (live.status === 'loading') return <ActivityIndicator color={colors.accent} />;
  if (live.status === 'error' || !live.booking) return <Message icon="car-off" text={t('state.gone')} />;
  return <BookingDetail booking={live.booking} documents={live.documents} />;
}

function BookingDetail({ booking, documents }: { booking: Booking; documents: DocumentStatuses }) {
  const { t } = useTranslation();
  const { text, price, date } = useFormat();
  const isWide = useBreakpoint() !== 'mobile';
  const [cancelling, setCancelling] = useState(false);

  return (
    <>
      <Card style={styles.cover}>
        <CarCover
          url={booking.imageUrl}
          name={`${text(booking.brandName)} ${booking.modelName}`}
          height={isWide ? 360 : 220}
        />
      </Card>
      <Card>
        <InfoRow label={t('bookings.bookedOn')} value={date(booking.createdAt)} />
        <InfoRow label={t('bookings.status')} value={t(`bookings.statuses.${booking.status}`)} />
        <InfoRow label={t('models.price')} value={price(booking.price)} />
        <InfoRow label={t('reserve.payNow')} value={price(booking.reserveFee)} />
        {booking.cancelReason ? (
          <InfoRow label={t('bookings.reasonGiven')} value={t(`bookings.reasons.${booking.cancelReason}`)} />
        ) : null}
      </Card>

      {booking.status === 'cancelled' ? (
        <AppText tone="secondary">{t('bookings.refund')}</AppText>
      ) : (
        <>
          <SectionHeader title={t('bookings.progress')} />
          <Card>
            {bookingSteps(booking.status, documents).map(({ step, done }) => (
              <View key={step} style={styles.step}>
                <Icon
                  name={done ? 'check-circle' : 'circle-outline'}
                  color={done ? colors.success : colors.textMuted}
                />
                <AppText tone={done ? 'default' : 'muted'}>{t(`bookings.steps.${step}`)}</AppText>
              </View>
            ))}
          </Card>
          <SectionHeader title={t('bookings.documents')} />
          <AppText tone="muted">{t('bookings.documentsHelp')}</AppText>
          <View style={styles.documents}>
            {DOCUMENT_TYPES.map((type) => (
              <DocumentTile
                key={type}
                bookingId={booking.id}
                bookingStatus={booking.status}
                type={type}
                status={documents[type]}
              />
            ))}
          </View>
        </>
      )}

      {canCancel(booking.status) ? (
        <Button kind="danger" label={t('bookings.cancel')} onPress={() => setCancelling(true)} />
      ) : null}
      <CancelDialog bookingId={booking.id} visible={cancelling} onClose={() => setCancelling(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  cover: { padding: 0 },
  step: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  documents: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});

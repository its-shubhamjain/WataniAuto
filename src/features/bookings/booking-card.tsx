import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, View } from 'react-native';

import { CarCover } from '@/features/catalogue/car-cover';
import { CarPhoto } from '@/features/catalogue/car-photo';
import { useFormat } from '@/shared/i18n/use-format';
import { spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Card } from '@/shared/ui/atoms/card';

import type { Booking } from './booking-repository';
import { StatusText } from './status-text';

export function BookingCard({ booking }: { booking: Booking }) {
  const { t } = useTranslation();
  const { text, date } = useFormat();
  const router = useRouter();
  const isWide = useBreakpoint() !== 'mobile';
  const name = `${text(booking.brandName)} ${booking.modelName}`;

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={name}
      onPress={() => router.push({ pathname: '/bookings/[bookingId]', params: { bookingId: booking.id } })}>
      <Card style={[styles.card, isWide && styles.wide]}>
        {isWide ? (
          <View style={styles.photo}>
            <CarPhoto url={booking.imageUrl} name={name} height={150} />
          </View>
        ) : (
          <CarCover url={booking.imageUrl} name={name} height={200} />
        )}
        <View style={styles.text}>
          {isWide ? <AppText variant="heading">{name}</AppText> : null}
          <View style={styles.facts}>
            <View>
              <AppText variant="caption" tone="muted">
                {t('bookings.bookedOn')}
              </AppText>
              <AppText>{date(booking.createdAt)}</AppText>
            </View>
            <View>
              <AppText variant="caption" tone="muted">
                {t('bookings.status')}
              </AppText>
              <StatusText status={booking.status} />
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 0 },
  wide: { flexDirection: 'row' },
  photo: { width: 260 },
  text: { flex: 1, gap: spacing.sm, padding: spacing.sm },
  facts: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
});

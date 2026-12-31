import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { Message } from '@/shared/ui/molecules/message';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { BookingCard } from './booking-card';
import { useMyBookings } from './booking-queries';

export function BookingsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const session = useSession();
  const bookings = useMyBookings();

  return (
    <AppScreen title={t('nav.bookings')}>
      {session.status === 'signedIn' ? (
        <QueryView query={bookings}>
          {(all) =>
            all.length === 0 ? (
              <Message
                icon="car-clock"
                text={t('bookings.empty')}
                action={{ label: t('bookings.browse'), onPress: () => router.push('/models') }}
              />
            ) : (
              all.map((booking) => <BookingCard key={booking.id} booking={booking} />)
            )
          }
        </QueryView>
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

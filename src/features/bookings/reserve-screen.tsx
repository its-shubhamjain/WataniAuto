import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { priceWithVat } from '@/domain/pricing';
import { useModel } from '@/features/catalogue/catalogue-queries';
import type { CarModel } from '@/features/catalogue/catalogue-repository';
import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';
import { TextLink } from '@/shared/ui/atoms/text-link';
import { InfoRow } from '@/shared/ui/molecules/info-row';
import { Message } from '@/shared/ui/molecules/message';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { useCreateBooking } from './booking-queries';

export function ReserveScreen() {
  const { t } = useTranslation();
  const { modelId } = useLocalSearchParams<{ modelId: string }>();
  const model = useModel(modelId);
  return (
    <AppScreen
      title={t('reserve.title')}
      showBack
      parent={{
        title: model.data?.name ?? t('models.title'),
        href: { pathname: '/models/[modelId]', params: { modelId } },
      }}
      width="form">
      <QueryView query={model}>
        {(data) => (data ? <Review model={data} /> : <Message icon="car-off" text={t('state.gone')} />)}
      </QueryView>
    </AppScreen>
  );
}

function Review({ model }: { model: CarModel }) {
  const { t } = useTranslation();
  const { text, price } = useFormat();
  const router = useRouter();
  const session = useSession();
  const create = useCreateBooking();
  const amounts = priceWithVat(model.price);

  const confirm = () =>
    create.mutate(model, {
      onSuccess: (bookingId) => router.replace({ pathname: '/bookings/[bookingId]', params: { bookingId } }),
    });

  return (
    <>
      <AppText tone="secondary">{t('reserve.review')}</AppText>
      <Card>
        <AppText variant="heading">{`${text(model.brandName)} ${model.name}`}</AppText>
        <InfoRow label={t('reserve.vehiclePrice')} value={price(amounts.price)} />
        <InfoRow label={t('reserve.vat')} value={price(amounts.vat)} />
        <InfoRow label={t('reserve.total')} value={price(amounts.total)} strong />
        <InfoRow label={t('reserve.payNow')} value={price(model.reserveFee)} strong />
      </Card>
      <AppText tone="muted">{t('reserve.simulated')}</AppText>
      <TextLink
        label={t('reserve.policy')}
        onPress={() => router.push({ pathname: '/info/[page]', params: { page: 'cancellation' } })}
      />
      {create.isError ? <AppText tone="error">{t('errors.unknown')}</AppText> : null}
      {session.status === 'signedIn' ? (
        <Button label={t('reserve.confirm')} disabled={create.isPending} onPress={confirm} />
      ) : (
        <Button label={t('nav.login')} onPress={() => router.push('/login')} />
      )}
    </>
  );
}

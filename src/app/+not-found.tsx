import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Screen } from '@/shared/ui/organisms/screen';

export default function NotFoundRoute() {
  const { t } = useTranslation();
  const router = useRouter();
  return (
    <Screen width="form">
      <AppText variant="title" accessibilityRole="header">
        {t('notFound.title')}
      </AppText>
      <Button label={t('notFound.action')} onPress={() => router.replace('/home')} />
    </Screen>
  );
}

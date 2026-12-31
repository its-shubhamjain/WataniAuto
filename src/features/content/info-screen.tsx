import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Card } from '@/shared/ui/atoms/card';
import { Message } from '@/shared/ui/molecules/message';

import { INFO_PAGES } from './pages';

export function InfoScreen() {
  const { t } = useTranslation();
  const { text } = useFormat();
  const { page: pageId } = useLocalSearchParams<{ page: string }>();
  const page = INFO_PAGES.find((entry) => entry.id === pageId);

  if (!page) {
    return (
      <AppScreen title={t('nav.info')} showBack>
        <Message icon="file-question-outline" text={t('state.gone')} />
      </AppScreen>
    );
  }
  return (
    <AppScreen title={text(page.title)} showBack>
      {page.sections.map((section) => (
        <Card key={section.heading.en}>
          <AppText variant="heading">{text(section.heading)}</AppText>
          <AppText variant="bodyLarge" tone="secondary">
            {text(section.body)}
          </AppText>
        </Card>
      ))}
    </AppScreen>
  );
}

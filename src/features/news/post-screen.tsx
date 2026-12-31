import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Message } from '@/shared/ui/molecules/message';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { usePosts } from './news';

export function PostScreen() {
  const { t } = useTranslation();
  const { text, date } = useFormat();
  const { postId } = useLocalSearchParams<{ postId: string }>();
  const posts = usePosts();

  return (
    <AppScreen title={t('home.news')} showBack>
      <QueryView query={posts}>
        {(all) => {
          const post = all.find((entry) => entry.id === postId);
          if (!post) return <Message icon="newspaper-remove" text={t('state.gone')} />;
          return (
            <>
              <AppText variant="title">{text(post.title)}</AppText>
              <AppText tone="muted">{date(new Date(post.date))}</AppText>
              <AppText variant="bodyLarge">{text(post.body)}</AppText>
            </>
          );
        }}
      </QueryView>
    </AppScreen>
  );
}

import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { useFormat } from '@/shared/i18n/use-format';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Card } from '@/shared/ui/atoms/card';

import type { Post } from './news';

export function PostCard({ post }: { post: Post }) {
  const { text, date } = useFormat();
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={text(post.title)}
      onPress={() => router.push({ pathname: '/posts/[postId]', params: { postId: post.id } })}>
      <Card>
        <AppText variant="bodyLarge" numberOfLines={2}>
          {text(post.title)}
        </AppText>
        <AppText tone="muted" numberOfLines={2}>
          {text(post.body)}
        </AppText>
        <AppText variant="caption" tone="muted">
          {date(new Date(post.date))}
        </AppText>
      </Card>
    </Pressable>
  );
}

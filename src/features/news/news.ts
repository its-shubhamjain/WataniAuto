import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { getList } from '@/services/firebase/get-list';
import { collection, db, orderBy, query } from '@/services/firebase/sdk';

const localizedText = z.object({ en: z.string(), ar: z.string() });

const postSchema = z.object({
  id: z.string(),
  title: localizedText,
  body: localizedText,
  /** ISO date, such as 2026-12-01. It sorts correctly as text. */
  date: z.iso.date(),
});

export type Post = z.infer<typeof postSchema>;

async function getPosts() {
  const entries = await getList(query(collection(db, 'posts'), orderBy('date', 'desc')));
  return entries.map((entry) => postSchema.parse(entry));
}

export const usePosts = () => useQuery({ queryKey: ['posts'], queryFn: getPosts });

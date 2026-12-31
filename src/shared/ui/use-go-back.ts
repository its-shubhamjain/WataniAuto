import { useRouter, type Href } from 'expo-router';

/** A page opened from a link has no history, so Back leads to its parent page instead. */
export function useGoBack(parent: Href) {
  const router = useRouter();
  return () => (router.canGoBack() ? router.back() : router.replace(parent));
}

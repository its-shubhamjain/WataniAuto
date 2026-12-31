import { useQuery } from '@tanstack/react-query';

import { useSession } from '@/features/session/session-provider';

import { profileRepository } from './profile-repository';

export const profileKey = ['profile'];

export function useProfile() {
  const session = useSession();
  const userId = session.status === 'signedIn' ? session.user.id : undefined;
  return useQuery({
    queryKey: [...profileKey, userId],
    queryFn: profileRepository.get,
    enabled: userId !== undefined,
  });
}

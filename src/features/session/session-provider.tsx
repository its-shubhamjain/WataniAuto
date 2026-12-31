import { createContext, use, useEffect, useState, type PropsWithChildren } from 'react';

import { sessionRepository, type SessionUser } from './session-repository';

type SessionState = { status: 'loading' } | { status: 'guest' } | { status: 'signedIn'; user: SessionUser };

/** `refresh` rereads the account after a change that Firebase does not announce, such as a new name. */
type Session = SessionState & { refresh: () => Promise<void> };

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  // undefined means Firebase has not reported yet; null means a guest.
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  useEffect(() => sessionRepository.subscribe(setUser), []);

  const state: SessionState =
    user === undefined ? { status: 'loading' } : user === null ? { status: 'guest' } : { status: 'signedIn', user };
  const refresh = async () => setUser(await sessionRepository.refresh());

  return <SessionContext value={{ ...state, refresh }}>{children}</SessionContext>;
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}

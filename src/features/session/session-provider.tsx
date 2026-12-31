import { createContext, use, useEffect, useRef, useState, type PropsWithChildren } from 'react';

import { sessionRepository, type SessionUser } from './session-repository';

type SessionState = { status: 'loading' } | { status: 'guest' } | { status: 'signedIn'; user: SessionUser };

/** `refresh` rereads the account after a change that Firebase does not announce, such as a new name. */
type Session = SessionState & {
  refresh: () => Promise<void>;
  /** Runs a change with several steps and reports only its result, so a failed sign-up never looks signed in. */
  settle: (change: () => Promise<void>) => Promise<void>;
};

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  // undefined means Firebase has not reported yet; null means a guest.
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  const settling = useRef(false);

  useEffect(
    () =>
      sessionRepository.subscribe((current) => {
        if (!settling.current) setUser(current);
      }),
    [],
  );

  const state: SessionState =
    user === undefined ? { status: 'loading' } : user === null ? { status: 'guest' } : { status: 'signedIn', user };
  const refresh = async () => setUser(await sessionRepository.refresh());

  const settle = async (change: () => Promise<void>) => {
    settling.current = true;
    try {
      await change();
    } finally {
      settling.current = false;
      await refresh();
    }
  };

  return <SessionContext value={{ ...state, refresh, settle }}>{children}</SessionContext>;
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside SessionProvider');
  return session;
}

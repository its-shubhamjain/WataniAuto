import { auth, onAuthStateChanged, reload, signOut } from '@/services/firebase/sdk';

export type SessionUser = { id: string; email: string | null; name: string | null; phoneVerified: boolean };

type FirebaseUser = NonNullable<typeof auth.currentUser>;

const toSessionUser = (user: FirebaseUser): SessionUser => ({
  id: user.uid,
  email: user.email,
  name: user.displayName,
  // Firebase only stores a phone number on the account once its code is confirmed.
  phoneVerified: user.phoneNumber !== null,
});

export const sessionRepository = {
  /** Calls back once with the saved session, then on every sign-in and sign-out. */
  subscribe: (onChange: (user: SessionUser | null) => void) =>
    onAuthStateChanged(auth, (user) => onChange(user ? toSessionUser(user) : null)),
  /** Name and phone changes do not trigger `subscribe`, so they are read again after an edit. */
  refresh: async () => {
    if (!auth.currentUser) return null;
    await reload(auth.currentUser);
    return toSessionUser(auth.currentUser);
  },
  signOut: () => signOut(auth),
};

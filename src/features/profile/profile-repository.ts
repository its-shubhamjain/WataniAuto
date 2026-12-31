import { z } from 'zod';

import {
  auth,
  db,
  deleteDoc,
  deleteUser,
  doc,
  EmailAuthProvider,
  getDoc,
  reauthenticateWithCredential,
  updateDoc,
  updatePassword,
  updateProfile,
} from '@/services/firebase/sdk';

const profileSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phone: z.string().default(''),
  city: z.string().default(''),
});

export type Profile = z.infer<typeof profileSchema>;
export type ProfileChanges = Pick<Profile, 'firstName' | 'lastName' | 'city'>;

function currentUser() {
  if (!auth.currentUser) throw new Error('This action needs a signed-in user');
  return auth.currentUser;
}

/** Firebase refuses to change a password or delete an account unless the user has just signed in. */
async function confirmPassword(password: string) {
  const user = currentUser();
  await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email ?? '', password));
  return user;
}

export const profileRepository = {
  get: async () => {
    const snapshot = await getDoc(doc(db, 'users', currentUser().uid));
    return profileSchema.parse(snapshot.data());
  },
  update: async (changes: ProfileChanges) => {
    const user = currentUser();
    await updateDoc(doc(db, 'users', user.uid), changes);
    await updateProfile(user, { displayName: `${changes.firstName} ${changes.lastName}` });
  },
  changePassword: async (currentPassword: string, newPassword: string) => {
    await updatePassword(await confirmPassword(currentPassword), newPassword);
  },
  deleteAccount: async (password: string) => {
    const user = await confirmPassword(password);
    // The profile goes first: once the account is gone, the rules no longer allow it.
    await deleteDoc(doc(db, 'users', user.uid));
    await deleteUser(user);
  },
};

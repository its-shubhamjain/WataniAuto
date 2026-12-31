import { getDocs } from './sdk';

/**
 * Reads a list of unchecked items. Without a connection, phones answer from their local copy, and
 * an empty copy looks like an empty collection. That case fails here, so the screen offers a retry.
 */
export async function getList(listQuery: Parameters<typeof getDocs>[0]) {
  const snapshot = await getDocs(listQuery);
  if (snapshot.empty && snapshot.metadata.fromCache) throw new Error('No connection and nothing saved');
  return snapshot.docs.map((entry) => ({ id: entry.id, ...(entry.data() as object) }));
}

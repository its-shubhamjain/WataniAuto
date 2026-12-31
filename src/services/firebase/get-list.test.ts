import { getList } from './get-list';
import { getDocs, query } from './sdk';

jest.mock('./sdk', () => ({ getDocs: jest.fn(), query: jest.fn() }));

const answer = (docs: unknown[], fromCache: boolean) =>
  jest.mocked(getDocs).mockResolvedValue({ docs, empty: docs.length === 0, metadata: { fromCache } } as never);
const read = () => getList(query({} as never));

test('fails when offline with nothing saved', async () => {
  answer([], true);
  await expect(read()).rejects.toThrow('No connection');
});

test('returns saved items when offline, and an empty list when the server says so', async () => {
  answer([{ id: 'uni-t', data: () => ({ name: 'UNI-T' }) }], true);
  await expect(read()).resolves.toEqual([{ id: 'uni-t', name: 'UNI-T' }]);
  answer([], false);
  await expect(read()).resolves.toEqual([]);
});

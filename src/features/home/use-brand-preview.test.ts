import { act, renderHook } from '@testing-library/react-native';

import { useBrandPreview } from './use-brand-preview';

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

const wait = (ms: number) => act(async () => jest.advanceTimersByTime(ms));

test('stays closed when the pointer only crosses a brand', async () => {
  const { result } = await renderHook(() => useBrandPreview());
  result.current.open('kia');
  await wait(50);
  result.current.close();
  await wait(1000);
  expect(result.current.previewId).toBeUndefined();
});

test('stays open while the pointer moves from the row to the panel, then closes', async () => {
  const { result } = await renderHook(() => useBrandPreview());
  result.current.open('kia');
  await wait(500);
  expect(result.current.previewId).toBe('kia');

  result.current.close();
  await wait(50);
  result.current.keep();
  await wait(1000);
  expect(result.current.previewId).toBe('kia');

  result.current.close();
  await wait(1000);
  expect(result.current.previewId).toBeUndefined();
});

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import { i18n } from '@/shared/i18n';

import { authRepository } from '../auth-repository';
import { VerifyPhoneScreen } from './verify-phone-screen';

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn() }) }));
jest.mock('@/shared/ui/use-go-back', () => ({ useGoBack: () => jest.fn() }));
jest.mock('@/features/session/session-provider', () => ({ useSession: () => ({ refresh: jest.fn() }) }));
jest.mock('../auth-repository', () => ({
  authRepository: { getPendingPhone: jest.fn(), sendPhoneCode: jest.fn(), confirmPhone: jest.fn() },
}));

beforeEach(() => i18n.changeLanguage('en'));

test('Enter verifies the code only once the button is enabled', async () => {
  jest.mocked(authRepository.getPendingPhone).mockResolvedValue('+96500000000');
  jest.mocked(authRepository.sendPhoneCode).mockResolvedValue('verification-id' as never);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 }, mutations: { gcTime: 0 } } });
  await render(
    <QueryClientProvider client={client}>
      <VerifyPhoneScreen />
    </QueryClientProvider>,
  );
  await waitFor(() => expect(authRepository.sendPhoneCode).toHaveBeenCalled());
  await act(async () => {});
  const input = screen.getByLabelText(i18n.t('auth.code'));

  await fireEvent.changeText(input, '12345');
  await fireEvent(input, 'submitEditing');
  expect(authRepository.confirmPhone).not.toHaveBeenCalled();

  await fireEvent.changeText(input, '123456');
  await waitFor(() => expect(screen.getByRole('button', { name: i18n.t('auth.verify') })).toBeEnabled());
  await fireEvent(input, 'submitEditing');
  await waitFor(() => expect(authRepository.confirmPhone).toHaveBeenCalledWith('verification-id', '123456'));
});

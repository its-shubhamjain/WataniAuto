import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { i18n } from '@/shared/i18n';

import { authRepository } from '../auth-repository';
import { LoginScreen } from './login-screen';

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn() }) }));
jest.mock('../auth-repository', () => ({ authRepository: { login: jest.fn() } }));

beforeEach(() => i18n.changeLanguage('en'));

test('shows one message when the email or password is wrong', async () => {
  jest.mocked(authRepository.login).mockRejectedValue({ code: 'auth/invalid-credential' });
  await render(<LoginScreen />);

  await fireEvent.changeText(screen.getByLabelText('Email'), 'driver@example.test');
  await fireEvent.changeText(screen.getByLabelText('Password'), 'not-the-password');
  await fireEvent.press(screen.getByRole('button', { name: 'Login' }));
  await act(async () => {});

  expect(screen.getAllByText('The email or password is wrong.')).toHaveLength(1);
});

import { fireEvent, render, screen } from '@testing-library/react-native';

import { i18n } from '@/shared/i18n';

import { SiteMenu } from './site-menu';

const mockNavigate = jest.fn();
let mockSession: object;
jest.mock('expo-router', () => ({ useRouter: () => ({ navigate: mockNavigate }) }));
jest.mock('@/features/session/session-provider', () => ({ useSession: () => mockSession }));

beforeEach(async () => {
  mockNavigate.mockClear();
  await i18n.changeLanguage('en');
});

test('offers a guest login and registration, and no account links', async () => {
  mockSession = { status: 'guest' };
  const onClose = jest.fn();
  await render(<SiteMenu visible onClose={onClose} />);
  expect(screen.queryByText('My Bookings')).toBeNull();

  await fireEvent.press(screen.getByRole('button', { name: 'Register Now' }));
  expect(onClose).toHaveBeenCalled();
  expect(mockNavigate).toHaveBeenCalledWith('/register');
});

test('shows the account of a signed-in user, with pages that do not exist yet as plain text', async () => {
  mockSession = { status: 'signedIn', user: { id: '1', name: 'Test Person', email: 'test@example.com', phoneVerified: true } };
  await render(<SiteMenu visible onClose={jest.fn()} />);
  expect(screen.getByText('Test Person')).toBeTruthy();
  expect(screen.queryByText('Register Now')).toBeNull();
  expect(screen.getByText('My Vehicles')).toBeTruthy();
  expect(screen.queryByRole('link', { name: /My Vehicles/ })).toBeNull();

  await fireEvent.press(screen.getByRole('link', { name: /My Bookings/ }));
  expect(mockNavigate).toHaveBeenCalledWith('/bookings');
});

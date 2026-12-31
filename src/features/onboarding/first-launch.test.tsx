import { act, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Text } from 'react-native';

import RootLayout from '@/app/_layout';
import StartRoute from '@/app/index';
import { usePreferences } from '@/shared/i18n/preferences';

jest.mock('@expo-google-fonts/alexandria', () => ({ useFonts: () => [true, null] }));
jest.mock('@/shared/i18n/direction', () => ({ applyDirection: jest.fn() }));
jest.mock('@/features/session/session-provider', () => ({
  SessionProvider: ({ children }: { children: React.ReactNode }) => children,
  useSession: () => ({ status: 'guest' }),
}));

const routes = {
  _layout: RootLayout,
  language: () => <Text>language</Text>,
  tutorial: () => <Text>tutorial</Text>,
  index: StartRoute,
  '(tabs)/home': () => <Text>home</Text>,
  '(auth)/login': () => <Text>login</Text>,
};

test.each([
  { hasChosenLanguage: false, hasSeenTutorial: false, opens: 'language', path: '/language' },
  { hasChosenLanguage: true, hasSeenTutorial: false, opens: 'tutorial', path: '/tutorial' },
  { hasChosenLanguage: true, hasSeenTutorial: true, opens: 'home', path: '/home' },
])('a launch opens $opens', async ({ opens, path, ...preferences }) => {
  usePreferences.setState({ language: 'en', ...preferences });
  jest.useFakeTimers();
  await renderRouter(routes, { initialUrl: '/' });
  expect(screen.getByText('Welcome to')).toBeTruthy();
  await act(async () => jest.advanceTimersByTime(2000));
  expect(screen.getByText(opens)).toBeTruthy();
  expect(screen).toHavePathname(path);
});

import { fireEvent, render, screen } from '@testing-library/react-native';

import { i18n } from '@/shared/i18n';
import { usePreferences } from '@/shared/i18n/preferences';

import { LanguageMenu } from './language-menu';

beforeEach(async () => {
  await i18n.changeLanguage('en');
  usePreferences.setState({ language: 'en', hasChosenLanguage: true });
});

test('opens a list with the current language marked, and closes it after a choice', async () => {
  await render(<LanguageMenu />);
  expect(screen.queryByRole('radio', { name: 'English' })).toBeNull();

  await fireEvent.press(screen.getByRole('button', { name: /^EN/ }));
  expect(screen.getByRole('radio', { name: 'English' })).toBeChecked();

  await fireEvent.press(screen.getByRole('radio', { name: 'العربية' }));
  expect(usePreferences.getState().language).toBe('ar');
  expect(screen.queryByRole('radio', { name: 'English' })).toBeNull();
});

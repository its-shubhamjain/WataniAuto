import { fireEvent, render, screen } from '@testing-library/react-native';

import { i18n } from '@/shared/i18n';
import { usePreferences } from '@/shared/i18n/preferences';

import { LanguageScreen } from './language-screen';

beforeEach(async () => {
  await i18n.changeLanguage('en');
  usePreferences.setState({ language: 'ar', hasChosenLanguage: false });
});

test('saves the chosen language only when Next is pressed', async () => {
  await render(<LanguageScreen />);

  await fireEvent.press(screen.getByRole('radio', { name: 'English' }));
  expect(usePreferences.getState().hasChosenLanguage).toBe(false);

  await fireEvent.press(screen.getByRole('button', { name: 'Next' }));
  expect(usePreferences.getState()).toMatchObject({ language: 'en', hasChosenLanguage: true });
});

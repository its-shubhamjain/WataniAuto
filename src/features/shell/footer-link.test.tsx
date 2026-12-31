import { render, screen } from '@testing-library/react-native';

import { FooterLink } from './footer-link';

jest.mock('expo-router', () => {
  const { cloneElement } = jest.requireActual('react');
  return { Link: ({ children, href }: { children: React.ReactElement; href: string }) => cloneElement(children, { role: 'link', testID: href }) };
});

test('is plain text until it is given a link', async () => {
  const { rerender } = await render(<FooterLink label="Careers" />);
  expect(screen.getByText('Careers')).toBeTruthy();
  expect(screen.queryByRole('link')).toBeNull();

  await rerender(<FooterLink label="Careers" href="/home" />);
  expect(screen.getByRole('link', { name: 'Careers' }).props.testID).toBe('/home');
});

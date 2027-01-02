import type { Href } from 'expo-router';

import bookings from '@/assets/images/menu/bookings.png';
import compare from '@/assets/images/menu/compare.png';
import referrals from '@/assets/images/menu/referrals.png';
import type { Translations } from '@/shared/i18n/en';
import type { IconName } from '@/shared/ui/atoms/icon';

/** A name from the icon font, or a picture for the icons the font does not have. */
export type MenuIcon = IconName | number;

/** An entry without an `href` is shown but cannot be pressed. To make it work, add one, as in footer-links.ts. */
export type MenuLink = { label: keyof Translations['menu']; icon: MenuIcon; href?: Href; highlighted?: boolean };

/** Only shown after logging in. */
export const ACCOUNT_LINKS: MenuLink[] = [
  { label: 'bookings', icon: bookings, href: '/bookings' },
  { label: 'vehicles', icon: 'car' },
  { label: 'referrals', icon: referrals, highlighted: true },
];

export const CAR_LINKS: MenuLink[] = [{ label: 'compare', icon: compare }];

export const COMPANY_MENU_LINKS: MenuLink[] = [
  { label: 'findUs', icon: 'store-search' },
  { label: 'blogs', icon: 'text-box' },
  { label: 'careers', icon: 'briefcase' },
  { label: 'contact', icon: 'phone' },
];

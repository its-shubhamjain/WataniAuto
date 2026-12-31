import type { Href } from 'expo-router';

import type { Translations } from '@/shared/i18n/en';
import type { IconName } from '@/shared/ui/atoms/icon';

/**
 * What the website footer shows besides the information pages, which come from INFO_PAGES.
 *
 * An entry without an `href` is shown but cannot be pressed. To make it work, add one:
 *   a page of this app    href: '/careers'
 *   another website       href: 'https://www.instagram.com/account'
 *   a phone or an email   href: 'tel:+966...' or 'mailto:name@example.com'
 */
type FooterLabel = keyof Translations['footer'];

export const COMPANY_LINKS: { label: FooterLabel; href?: Href }[] = [
  { label: 'findUs' },
  { label: 'news' },
  { label: 'careers' },
];

/** Placeholders from the Figma file, so they do not call or email anyone yet. */
export const CONTACT_LINKS: { text: string; href?: Href }[] = [
  { text: '1800 1800 1800' },
  { text: 'contact@watani.com' },
];

export const SOCIAL_LINKS: { name: string; icon: IconName; href?: Href }[] = [
  { name: 'Facebook', icon: 'facebook' },
  { name: 'Twitter', icon: 'twitter' },
  { name: 'Instagram', icon: 'instagram' },
  { name: 'LinkedIn', icon: 'linkedin' },
  { name: 'Snapchat', icon: 'snapchat' },
];

import type { Language } from './preferences';

/** Browsers flip start/end styles as soon as the page direction changes. */
export function applyDirection(language: Language) {
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
}

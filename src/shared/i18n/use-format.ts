import { usePreferences, type Language } from './preferences';

export type LocalizedText = Record<Language, string>;

/** Formats prices, dates and two-language content from the database in the chosen language. */
export function useFormat() {
  const language = usePreferences((state) => state.language);
  // Latin digits in both languages, as the design uses.
  const locale = language === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB';

  return {
    text: (value: LocalizedText) => value[language],
    price: (halalas: number) => {
      const amount = (halalas / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
      return language === 'ar' ? `${amount} ر.س` : `SR ${amount}`;
    },
    date: (date: Date) => date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }),
  };
}

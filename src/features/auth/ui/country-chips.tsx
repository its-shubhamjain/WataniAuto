import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { PHONE_COUNTRIES, type PhoneCountry } from '@/domain/phone';
import { spacing } from '@/shared/theme/tokens';
import { Chip } from '@/shared/ui/molecules/chip';

const COUNTRIES = Object.keys(PHONE_COUNTRIES) as PhoneCountry[];

/** The marks keep the plus sign in front of the number in Arabic. */
export const dialCode = (country: PhoneCountry) => `\u2066${PHONE_COUNTRIES[country].dialCode}\u2069`;

type CountryChipsProps = { value: PhoneCountry; onChange: (country: PhoneCountry) => void };

export function CountryChips({ value, onChange }: CountryChipsProps) {
  const { t } = useTranslation();
  return (
    <View role="group" aria-label={t('auth.country')} style={styles.countries}>
      {COUNTRIES.map((country) => (
        <Chip
          key={country}
          label={`${t(`auth.country${country}`)} ${dialCode(country)}`}
          selected={value === country}
          onPress={() => onChange(country)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  countries: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
});

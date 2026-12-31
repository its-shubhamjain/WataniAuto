import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import gb from '@/assets/images/flags/gb.png';
import sa from '@/assets/images/flags/sa.png';
import type { Language } from '@/shared/i18n/preferences';
import { spacing } from '@/shared/theme/tokens';

import { OptionCard } from '../molecules/option-card';

export const flags: Record<Language, number> = { ar: sa, en: gb };

type LanguageOptionsProps = { selected: Language; onSelect: (language: Language) => void };

/** Each greeting stays in its own language, so people recognise theirs. */
export function LanguageOptions({ selected, onSelect }: LanguageOptionsProps) {
  const { t } = useTranslation();
  return (
    <View accessibilityRole="radiogroup" style={styles.options}>
      <OptionCard
        label={t('language.arabic')}
        caption={t('language.arabicGreeting')}
        image={flags.ar}
        selected={selected === 'ar'}
        onPress={() => onSelect('ar')}
      />
      <OptionCard
        label={t('language.english')}
        caption={t('language.englishGreeting')}
        image={flags.en}
        selected={selected === 'en'}
        onPress={() => onSelect('en')}
      />
    </View>
  );
}

const styles = StyleSheet.create({ options: { gap: spacing.sm } });

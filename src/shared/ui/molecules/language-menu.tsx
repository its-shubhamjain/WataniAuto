import { useRef, useState, type ComponentRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { usePreferences, type Language } from '@/shared/i18n/preferences';
import { colors, fonts, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { Icon } from '../atoms/icon';

const LANGUAGES: Language[] = ['en', 'ar'];
const names = { en: 'language.english', ar: 'language.arabic' } as const;
const codes = { en: 'language.englishCode', ar: 'language.arabicCode' } as const;

/** The current language and an arrow. Pressing it opens the list of languages just below. */
export function LanguageMenu() {
  const { t } = useTranslation();
  const { width: windowWidth } = useWindowDimensions();
  const language = usePreferences((state) => state.language);
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const button = useRef<ComponentRef<typeof View>>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [place, setPlace] = useState({ paddingTop: 0, paddingHorizontal: 0 });

  const open = () => {
    button.current?.measureInWindow((x, y, width, height) =>
      // The list lines up with the end of the button, which is its left side in Arabic.
      setPlace({
        paddingTop: y + height + spacing.xs,
        paddingHorizontal: language === 'ar' ? x : windowWidth - x - width,
      }),
    );
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);
  const choose = (next: Language) => {
    close();
    if (next !== language) chooseLanguage(next);
  };

  return (
    <>
      <Pressable
        ref={button}
        accessibilityRole="button"
        accessibilityLabel={`${t(codes[language])}, ${t('language.title')}`}
        aria-expanded={isOpen}
        hitSlop={12}
        onPress={open}
        style={styles.button}>
        <AppText variant="bodyLarge" style={styles.code}>
          {t(codes[language])}
        </AppText>
        <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={20} />
      </Pressable>
      {/* A Modal closes on Escape and the Android back button. */}
      <Modal transparent animationType="fade" visible={isOpen} onRequestClose={close}>
        <Pressable accessible={false} tabIndex={-1} onPress={close} style={StyleSheet.absoluteFill} />
        {/* Padding and not `end`, because the web does not flip an `end` that is worked out while running. */}
        <View style={[styles.layer, place]}>
          <View accessibilityRole="radiogroup" accessibilityLabel={t('language.title')} style={styles.list}>
            {LANGUAGES.map((option) => (
              <Pressable
                key={option}
                accessibilityRole="radio"
                accessibilityLabel={t(names[option])}
                accessibilityState={{ checked: option === language }}
                onPress={() => choose(option)}
                style={({ pressed }) => [styles.option, (pressed || option === language) && styles.selected]}>
                <AppText style={styles.name}>{t(names[option])}</AppText>
                {option === language ? <Icon name="check" size={18} /> : null}
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs / 2 },
  code: { fontFamily: fonts.medium },
  layer: { ...StyleSheet.absoluteFill, alignItems: 'flex-end', pointerEvents: 'box-none' },
  list: {
    minWidth: 160,
    padding: spacing.xs / 2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceEnd,
    boxShadow: `0px 12px 44px ${colors.shadow}`,
  },
  option: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.web,
  },
  selected: { backgroundColor: colors.tile },
  name: { flex: 1 },
});

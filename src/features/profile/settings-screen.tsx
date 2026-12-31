import { Image } from 'expo-image';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';

import { FormError } from '@/features/auth/ui/form-error';
import { useSubmit } from '@/features/auth/ui/use-submit';
import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { usePreferences, type Language } from '@/shared/i18n/preferences';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { MenuRow } from '@/shared/ui/molecules/menu-row';
import { TextField } from '@/shared/ui/molecules/text-field';
import { Dialog } from '@/shared/ui/organisms/dialog';
import { flags, LanguageOptions } from '@/shared/ui/organisms/language-options';

import { profileRepository } from './profile-repository';

export function SettingsScreen() {
  const { t } = useTranslation();
  const session = useSession();
  const language = usePreferences((state) => state.language);
  const [choosingLanguage, setChoosingLanguage] = useState(false);
  const [deleting, setDeleting] = useState(false);

  return (
    <AppScreen title={t('profile.settings')} showBack parent={{ title: t('nav.profile'), href: '/profile' }} width="form">
      <MenuRow
        icon="translate"
        label={t('profile.language')}
        trailing={<Image source={flags[language]} style={styles.flag} />}
        onPress={() => setChoosingLanguage(true)}
      />
      {session.status === 'signedIn' ? (
        <Button kind="danger" label={t('profile.deleteAccount')} onPress={() => setDeleting(true)} />
      ) : null}
      {/* Mounted on opening, so it always starts from the current language. */}
      {choosingLanguage ? <LanguageDialog onClose={() => setChoosingLanguage(false)} /> : null}
      <DeleteDialog visible={deleting} onClose={() => setDeleting(false)} />
    </AppScreen>
  );
}

function LanguageDialog({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const isMobile = useBreakpoint() === 'mobile';
  const language = usePreferences((state) => state.language);
  const chooseLanguage = usePreferences((state) => state.chooseLanguage);
  const [selected, setSelected] = useState<Language>(language);
  const confirm = () => {
    onClose();
    chooseLanguage(selected);
  };

  return (
    <Dialog visible title={t('profile.changeLanguage')} placement={isMobile ? 'sheet' : 'center'} onClose={onClose}>
      <LanguageOptions selected={selected} onSelect={setSelected} />
      <Button label={t('profile.change')} onPress={confirm} />
    </Dialog>
  );
}

function DeleteDialog({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const { pending, errorKey, submit } = useSubmit();
  const confirm = () =>
    submit(async () => {
      await profileRepository.deleteAccount(password);
      onClose();
    });

  return (
    <Dialog visible={visible} title={t('profile.deleteAccount')} onClose={onClose}>
      <AppText tone="secondary">{t('profile.deleteConfirm')}</AppText>
      <TextField
        label={t('auth.password')}
        value={password}
        onChangeText={setPassword}
        secret={{ showLabel: t('auth.show'), hideLabel: t('auth.hide') }}
      />
      <FormError errorKey={errorKey} />
      <Button kind="danger" label={t('profile.deleteAccount')} disabled={!password || pending} onPress={() => void confirm()} />
      <Button kind="secondary" label={t('profile.cancel')} onPress={onClose} />
    </Dialog>
  );
}

const styles = StyleSheet.create({ flag: { width: 36, height: 24 } });

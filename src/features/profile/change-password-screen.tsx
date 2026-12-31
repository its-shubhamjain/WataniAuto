import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { changePasswordSchema, type ChangePasswordValues } from '@/features/auth/auth-schemas';
import { FormError } from '@/features/auth/ui/form-error';
import { FormTextField } from '@/features/auth/ui/form-text-field';
import { useSubmit } from '@/features/auth/ui/use-submit';
import { AppScreen } from '@/features/shell/app-screen';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';

import { profileRepository } from './profile-repository';

export function ChangePasswordScreen() {
  const { t } = useTranslation();
  const [done, setDone] = useState(false);
  const { control, handleSubmit } = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', password: '', confirmPassword: '' },
  });
  const { pending, errorKey, submit } = useSubmit();
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await profileRepository.changePassword(values.currentPassword, values.password);
      setDone(true);
    }),
  );

  return (
    <AppScreen title={t('profile.changePassword')} showBack parent={{ title: t('nav.profile'), href: '/profile' }} width="form">
      {done ? (
        <AppText variant="bodyLarge">{t('profile.passwordChanged')}</AppText>
      ) : (
        <>
          <FormTextField control={control} name="currentPassword" label={t('profile.currentPassword')} autoComplete="current-password" isPassword />
          <FormTextField control={control} name="password" label={t('auth.newPassword')} autoComplete="new-password" isPassword />
          <FormTextField control={control} name="confirmPassword" label={t('auth.confirmPassword')} autoComplete="new-password" isPassword />
          <FormError errorKey={errorKey} />
          <Button label={t('auth.save')} disabled={pending} onPress={() => void onSubmit()} />
        </>
      )}
    </AppScreen>
  );
}

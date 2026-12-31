import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';

import { authRepository } from '../auth-repository';
import { resetPasswordSchema, type ResetPasswordValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

export function ResetPasswordScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  // Firebase adds this one-time code to the link in the reset email.
  const { oobCode } = useLocalSearchParams<{ oobCode?: string }>();
  const [done, setDone] = useState(false);
  const { control, handleSubmit } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });
  const { pending, errorKey, submit } = useSubmit();

  if (!oobCode) {
    return (
      <AuthFrame title={t('auth.resetTitle')} onBack={() => router.replace('/login')}>
        <FormError errorKey="errors.expired" />
        <Button label={t('auth.forgotLink')} onPress={() => router.replace('/forgot-password')} />
      </AuthFrame>
    );
  }

  const onSubmit = handleSubmit(({ password }) =>
    submit(async () => {
      await authRepository.resetPassword(oobCode, password);
      setDone(true);
    }),
  );

  return (
    <AuthFrame title={t('auth.resetTitle')} onBack={() => router.replace('/login')}>
      {done ? (
        <>
          <AppText variant="bodyLarge">{t('auth.resetDone')}</AppText>
          <Button label={t('auth.login')} onPress={() => router.replace('/login')} />
        </>
      ) : (
        <>
          <FormTextField control={control} name="password" label={t('auth.newPassword')} autoComplete="new-password" isPassword />
          <FormTextField control={control} name="confirmPassword" label={t('auth.confirmPassword')} autoComplete="new-password" isPassword />
          <FormError errorKey={errorKey} />
          <Button label={t('auth.save')} disabled={pending} onPress={() => void onSubmit()} />
        </>
      )}
    </AuthFrame>
  );
}

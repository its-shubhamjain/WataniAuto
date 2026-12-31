import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';

import { authRepository } from '../auth-repository';
import { forgotPasswordSchema, type ForgotPasswordValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

export function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [sent, setSent] = useState(false);
  const { control, handleSubmit } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });
  const { pending, errorKey, submit } = useSubmit();
  const onSubmit = handleSubmit(({ email }) =>
    submit(async () => {
      await authRepository.sendResetLink(email);
      setSent(true);
    }),
  );

  return (
    <AuthFrame title={t('auth.forgotTitle')} onBack={() => router.navigate('/login')}>
      <AppText variant="bodyLarge">{sent ? t('auth.linkSent') : t('auth.forgotBody')}</AppText>
      {sent ? null : (
        <>
          <FormTextField
            control={control}
            name="email"
            label={t('auth.email')}
            autoComplete="email"
            keyboardType="email-address"
            onSubmitEditing={() => void onSubmit()}
          />
          <FormError errorKey={errorKey} />
          <Button label={t('auth.sendLink')} disabled={pending} onPress={() => void onSubmit()} />
        </>
      )}
    </AuthFrame>
  );
}

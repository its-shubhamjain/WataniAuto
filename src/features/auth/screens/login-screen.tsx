import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { TextLink } from '@/shared/ui/atoms/text-link';

import { authRepository } from '../auth-repository';
import { loginSchema, type LoginValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

export function LoginScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { control, handleSubmit } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const { pending, errorKey, submit } = useSubmit();
  // Nothing navigates on success: the root layout's guards react to the new session.
  const onSubmit = handleSubmit((values) => submit(() => authRepository.login(values)));

  // Firebase does not say which of the two is wrong, so both are marked and the message shows once.
  const isWrongLogin = errorKey === 'errors.wrongLogin';

  return (
    <AuthFrame title={t('auth.welcome')}>
      <FormTextField
        control={control}
        name="email"
        label={t('auth.email')}
        autoComplete="email"
        keyboardType="email-address"
        serverErrorKey={isWrongLogin ? errorKey : undefined}
      />
      <FormTextField
        control={control}
        name="password"
        label={t('auth.password')}
        autoComplete="current-password"
        isPassword
        invalid={isWrongLogin}
        onSubmitEditing={() => void onSubmit()}
      />
      <View style={styles.forgot}>
        <TextLink plain label={t('auth.forgotLink')} onPress={() => router.push('/forgot-password')} />
      </View>
      <FormError errorKey={isWrongLogin ? undefined : errorKey} />
      <Button label={t('auth.login')} disabled={pending} onPress={() => void onSubmit()} />
      <View style={styles.register}>
        <AppText>{t('auth.newUser')}</AppText>
        <TextLink label={t('auth.registerLink')} onPress={() => router.push('/register')} />
      </View>
      <TextLink plain label={t('auth.skip')} onPress={() => router.dismissTo('/home')} />
    </AuthFrame>
  );
}

const styles = StyleSheet.create({
  forgot: { flexDirection: 'row', justifyContent: 'flex-end' },
  register: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xs },
});

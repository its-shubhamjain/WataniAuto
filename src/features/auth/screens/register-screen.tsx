import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { useSession } from '@/features/session/session-provider';
import { spacing } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/atoms/button';
import { TextLink } from '@/shared/ui/atoms/text-link';
import { Checkbox } from '@/shared/ui/molecules/checkbox';
import { useGoBack } from '@/shared/ui/use-go-back';

import type { ErrorKey } from '../auth-error';
import { authRepository } from '../auth-repository';
import { registerSchema, type RegisterValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

export function RegisterScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const goBack = useGoBack('/login');
  const { control, handleSubmit } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      password: '',
      confirmPassword: '',
      acceptsTerms: false,
    },
  });
  const { pending, errorKey, submit } = useSubmit();
  const { refresh } = useSession();
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await authRepository.register(values);
      // The account signs in before its name is saved, so the session has to pick the name up.
      await refresh();
    }),
  );

  return (
    <AuthFrame title={t('auth.registerTitle')} onBack={goBack}>
      <View style={styles.names}>
        <View style={styles.name}>
          <FormTextField control={control} name="firstName" label={t('auth.firstName')} autoComplete="given-name" autoCapitalize="words" />
        </View>
        <View style={styles.name}>
          <FormTextField control={control} name="lastName" label={t('auth.lastName')} autoComplete="family-name" autoCapitalize="words" />
        </View>
      </View>
      <FormTextField control={control} name="email" label={t('auth.email')} autoComplete="email" keyboardType="email-address" />
      <FormTextField
        control={control}
        name="mobile"
        label={t('auth.mobile')}
        placeholder={t('auth.mobileHint')}
        prefix="+966"
        keyboardType="phone-pad"
        maxLength={9}
      />
      <FormTextField control={control} name="password" label={t('auth.password')} autoComplete="new-password" isPassword />
      <FormTextField control={control} name="confirmPassword" label={t('auth.confirmPassword')} autoComplete="new-password" isPassword />
      <Controller
        control={control}
        name="acceptsTerms"
        render={({ field, fieldState }) => (
          <Checkbox
            label={t('auth.agree')}
            checked={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message && t(fieldState.error.message as ErrorKey)}
          />
        )}
      />
      <View style={styles.links}>
        <TextLink label={t('auth.readTerms')} onPress={() => router.push('/info/terms')} />
        <TextLink label={t('auth.readPrivacy')} onPress={() => router.push('/info/privacy')} />
      </View>
      <FormError errorKey={errorKey} />
      <Button label={t('auth.registerAction')} disabled={pending} onPress={() => void onSubmit()} />
    </AuthFrame>
  );
}

const styles = StyleSheet.create({
  names: { flexDirection: 'row', gap: spacing.sm },
  name: { flex: 1 },
  links: { flexDirection: 'row', gap: spacing.md },
});

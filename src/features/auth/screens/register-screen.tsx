import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { PHONE_COUNTRIES, type PhoneCountry } from '@/domain/phone';
import { useSession } from '@/features/session/session-provider';
import { spacing } from '@/shared/theme/tokens';
import { Button } from '@/shared/ui/atoms/button';
import { TextLink } from '@/shared/ui/atoms/text-link';
import { Checkbox } from '@/shared/ui/molecules/checkbox';
import { Chip } from '@/shared/ui/molecules/chip';
import { useGoBack } from '@/shared/ui/use-go-back';

import type { ErrorKey } from '../auth-error';
import { authRepository } from '../auth-repository';
import { registerSchema, type RegisterValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

const COUNTRIES = Object.keys(PHONE_COUNTRIES) as PhoneCountry[];

/** The marks keep the plus sign in front of the number in Arabic. */
const dialCode = (country: PhoneCountry) => `\u2066${PHONE_COUNTRIES[country].dialCode}\u2069`;

export function RegisterScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const goBack = useGoBack('/login');
  const { control, handleSubmit, setValue, trigger, formState } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      country: 'SA',
      mobile: '',
      password: '',
      confirmPassword: '',
      acceptsTerms: false,
    },
  });
  const country = useWatch({ control, name: 'country' });
  const { isSubmitted } = formState;
  const chooseCountry = (value: PhoneCountry) => {
    setValue('country', value);
    if (isSubmitted) void trigger('mobile');
  };
  const { pending, errorKey, submit } = useSubmit();
  const { settle } = useSession();
  const onSubmit = handleSubmit((values) =>
    submit(() => settle(() => authRepository.register(values))),
  );

  return (
    <AuthFrame title={t('auth.registerTitle')} onBack={goBack}>
      <View style={styles.names}>
        <View style={styles.name}>
          <FormTextField control={control} name="firstName" label={t('auth.firstName')} autoComplete="given-name" autoCapitalize="words" />
        </View>
        <View style={styles.name}>
          <FormTextField control={control} name="lastName" label={t('auth.lastName')} autoComplete="family-name" autoCapitalize="words" errorBelow />
        </View>
      </View>
      <FormTextField control={control} name="email" label={t('auth.email')} autoComplete="email" keyboardType="email-address" />
      <View role="group" aria-label={t('auth.country')} style={styles.countries}>
        {COUNTRIES.map((option) => (
          <Chip
            key={option}
            label={`${t(`auth.country${option}`)} ${dialCode(option)}`}
            selected={country === option}
            onPress={() => chooseCountry(option)}
          />
        ))}
      </View>
      <FormTextField
        control={control}
        name="mobile"
        label={t('auth.mobileOptional')}
        placeholder={t(`auth.mobileHint${country}`)}
        prefix={dialCode(country)}
        keyboardType="phone-pad"
        maxLength={PHONE_COUNTRIES[country].digits}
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
  countries: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  links: { flexDirection: 'row', gap: spacing.md },
});

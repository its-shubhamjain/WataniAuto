import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { PHONE_COUNTRIES, type PhoneCountry } from '@/domain/phone';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { useGoBack } from '@/shared/ui/use-go-back';

import { authRepository } from '../auth-repository';
import { phoneSchema, type PhoneValues } from '../auth-schemas';
import { AuthFrame } from '../ui/auth-frame';
import { CountryChips, dialCode } from '../ui/country-chips';
import { FormError } from '../ui/form-error';
import { FormTextField } from '../ui/form-text-field';
import { useSubmit } from '../ui/use-submit';

/** Adds, changes or removes a number that is not verified yet. */
export function ChangePhoneScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const goBack = useGoBack('/profile');
  const queryClient = useQueryClient();
  const { control, handleSubmit, setValue, clearErrors } = useForm<PhoneValues>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { country: 'SA', mobile: '' },
  });
  const country = useWatch({ control, name: 'country' });
  const chooseCountry = (value: PhoneCountry) => {
    setValue('country', value);
    clearErrors('mobile');
  };
  const { pending, errorKey, submit } = useSubmit();
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await authRepository.changePhone(values);
      await queryClient.invalidateQueries({ queryKey: ['profile'] });
      if (values.mobile) router.replace('/verify-phone');
      else goBack();
    }),
  );

  return (
    <AuthFrame title={t('auth.changePhoneTitle')} onBack={goBack}>
      <AppText>{t('auth.changePhoneBody')}</AppText>
      <CountryChips value={country} onChange={chooseCountry} />
      <FormTextField
        control={control}
        name="mobile"
        label={t('auth.mobile')}
        placeholder={t(`auth.mobileHint${country}`)}
        prefix={dialCode(country)}
        keyboardType="phone-pad"
        maxLength={PHONE_COUNTRIES[country].digits}
        onSubmitEditing={() => void onSubmit()}
      />
      <FormError errorKey={errorKey} />
      <Button label={t('auth.save')} disabled={pending} onPress={() => void onSubmit()} />
    </AuthFrame>
  );
}

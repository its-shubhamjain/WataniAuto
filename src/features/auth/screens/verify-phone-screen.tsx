import { useMutation, useQuery } from '@tanstack/react-query';
import { Redirect, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useSession } from '@/features/session/session-provider';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { TextLink } from '@/shared/ui/atoms/text-link';
import { OtpInput } from '@/shared/ui/molecules/otp-input';
import { useGoBack } from '@/shared/ui/use-go-back';

import { authErrorKey } from '../auth-error';
import { authRepository } from '../auth-repository';
import { AuthFrame } from '../ui/auth-frame';
import { FormError } from '../ui/form-error';
import { useCountdown } from '../ui/use-countdown';

const CODE_LENGTH = 6;
const RESEND_SECONDS = 59;

export function VerifyPhoneScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const goBack = useGoBack('/home');
  const { refresh } = useSession();
  const [code, setCode] = useState('');
  const { secondsLeft, restart } = useCountdown(RESEND_SECONDS);

  const phone = useQuery({ queryKey: ['pending-phone'], queryFn: authRepository.getPendingPhone, gcTime: 0 });
  const sendCode = useMutation({ mutationFn: authRepository.sendPhoneCode, onSuccess: restart });
  const confirm = useMutation({
    mutationFn: async () => {
      if (!sendCode.data) return;
      await authRepository.confirmPhone(sendCode.data, code);
      await refresh();
      router.dismissTo('/home');
    },
  });

  // Send the first code as soon as the number is known.
  const { mutate: send } = sendCode;
  const phoneNumber = phone.data;
  useEffect(() => {
    if (phoneNumber) send(phoneNumber);
  }, [phoneNumber, send]);

  const error = confirm.error ?? sendCode.error ?? phone.error;
  const canVerify = code.length === CODE_LENGTH && sendCode.data !== undefined && !confirm.isPending;
  const verify = () => {
    if (canVerify) confirm.mutate();
  };
  const canResend = secondsLeft === 0 || sendCode.isError;

  const resend = () => {
    if (!phoneNumber) return;
    confirm.reset();
    send(phoneNumber);
  };

  if (phoneNumber === null) return <Redirect href="/home" />;

  return (
    <AuthFrame title={t('auth.verifyTitle')} onBack={goBack}>
      {phoneNumber ? (
        <AppText variant="bodyLarge">{t('auth.verifyBody', { phone: `\u2066${phoneNumber}\u2069` })}</AppText>
      ) : null}
      <OtpInput label={t('auth.code')} length={CODE_LENGTH} value={code} onChange={setCode} onSubmit={verify} />
      <FormError errorKey={error ? authErrorKey(error) : undefined} />
      <Button label={t('auth.verify')} disabled={!canVerify} onPress={verify} />
      <TextLink
        label={canResend ? t('auth.resend') : t('auth.resendIn', { time: `0:${String(secondsLeft).padStart(2, '0')}` })}
        disabled={!canResend || !phoneNumber || sendCode.isPending}
        onPress={resend}
      />
      <TextLink label={t('auth.changePhone')} onPress={() => router.replace('/change-phone')} />
      <TextLink label={t('auth.later')} onPress={() => router.dismissTo('/home')} />
    </AuthFrame>
  );
}

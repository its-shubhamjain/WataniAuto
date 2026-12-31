import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { profileSchema, type ProfileValues } from '@/features/auth/auth-schemas';
import { FormError } from '@/features/auth/ui/form-error';
import { FormTextField } from '@/features/auth/ui/form-text-field';
import { useSubmit } from '@/features/auth/ui/use-submit';
import { useSession } from '@/features/session/session-provider';
import { AppScreen } from '@/features/shell/app-screen';
import { Button } from '@/shared/ui/atoms/button';
import { QueryView } from '@/shared/ui/organisms/query-view';
import { useGoBack } from '@/shared/ui/use-go-back';

import { profileRepository, type Profile } from './profile-repository';
import { profileKey, useProfile } from './use-profile';

export function EditProfileScreen() {
  const { t } = useTranslation();
  const profile = useProfile();
  return (
    <AppScreen title={t('profile.edit')} showBack parent={{ title: t('nav.profile'), href: '/profile' }} width="form">
      <QueryView query={profile}>{(data) => <EditForm profile={data} />}</QueryView>
    </AppScreen>
  );
}

function EditForm({ profile }: { profile: Profile }) {
  const { t } = useTranslation();
  const goBack = useGoBack('/profile');
  const { refresh } = useSession();
  const queryClient = useQueryClient();
  const { control, handleSubmit } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: profile.firstName, lastName: profile.lastName, city: profile.city },
  });
  const { pending, errorKey, submit } = useSubmit();
  const onSubmit = handleSubmit((values) =>
    submit(async () => {
      await profileRepository.update(values);
      await queryClient.invalidateQueries({ queryKey: profileKey });
      await refresh();
      goBack();
    }),
  );

  return (
    <>
      <FormTextField control={control} name="firstName" label={t('auth.firstName')} autoCapitalize="words" maxLength={60} />
      <FormTextField control={control} name="lastName" label={t('auth.lastName')} autoCapitalize="words" maxLength={60} />
      <FormTextField control={control} name="city" label={t('profile.city')} autoCapitalize="words" maxLength={60} />
      <FormError errorKey={errorKey} />
      <Button label={t('auth.save')} disabled={pending} onPress={() => void onSubmit()} />
    </>
  );
}

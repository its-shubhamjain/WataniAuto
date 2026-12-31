import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { INFO_PAGES } from '@/features/content/pages';
import { useSession } from '@/features/session/session-provider';
import { sessionRepository } from '@/features/session/session-repository';
import { AppScreen } from '@/features/shell/app-screen';
import { useFormat } from '@/shared/i18n/use-format';
import { colors, spacing } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';
import { Icon } from '@/shared/ui/atoms/icon';
import { IconButton } from '@/shared/ui/atoms/icon-button';
import { MenuRow } from '@/shared/ui/molecules/menu-row';
import { Message } from '@/shared/ui/molecules/message';
import { Dialog } from '@/shared/ui/organisms/dialog';
import { QueryView } from '@/shared/ui/organisms/query-view';

import { useProfile } from './use-profile';

export function ProfileScreen() {
  const { t } = useTranslation();
  const { text } = useFormat();
  const router = useRouter();
  const session = useSession();
  const profile = useProfile();
  const [loggingOut, setLoggingOut] = useState(false);
  const signedIn = session.status === 'signedIn';

  return (
    <AppScreen title={t('nav.profile')}>
      {signedIn ? (
        <>
          <QueryView query={profile}>
            {(data) => (
              <Card style={styles.person}>
                <View style={styles.avatar}>
                  <Icon name="account" size={36} />
                </View>
                <View style={styles.details}>
                  <AppText variant="heading">{`${data.firstName} ${data.lastName}`}</AppText>
                  <AppText tone="secondary">{data.email}</AppText>
                  {data.phone ? (
                    <AppText tone="secondary" style={styles.phone}>
                      {data.phone}
                    </AppText>
                  ) : null}
                  {data.city ? <AppText tone="secondary">{data.city}</AppText> : null}
                </View>
                <IconButton icon="pencil" label={t('profile.edit')} onPress={() => router.push('/profile/edit')} />
              </Card>
            )}
          </QueryView>
          <View style={styles.list}>
            {session.user.phoneVerified || !profile.data ? null : (
              <>
                {profile.data.phone ? (
                  <MenuRow icon="cellphone-check" label={t('profile.verifyPhone')} onPress={() => router.push('/verify-phone')} />
                ) : null}
                <MenuRow
                  icon="cellphone"
                  label={t(profile.data.phone ? 'auth.changePhone' : 'profile.addPhone')}
                  onPress={() => router.push('/change-phone')}
                />
              </>
            )}
            <MenuRow icon="lock" label={t('profile.changePassword')} onPress={() => router.push('/profile/password')} />
            <MenuRow icon="car-clock" label={t('nav.bookings')} onPress={() => router.navigate('/bookings')} />
          </View>
        </>
      ) : (
        <Message
          icon="account-circle-outline"
          text={t('profile.signIn')}
          action={{ label: t('nav.login'), onPress: () => router.push('/login') }}
        />
      )}
      <MenuRow icon="cog" label={t('profile.settings')} onPress={() => router.push('/profile/settings')} />

      <AppText tone="muted">{t('profile.other')}</AppText>
      <View>
        {INFO_PAGES.map((page) => (
          <MenuRow
            key={page.id}
            label={text(page.title)}
            onPress={() => router.push({ pathname: '/info/[page]', params: { page: page.id } })}
          />
        ))}
      </View>
      {signedIn ? <Button kind="danger" label={t('profile.logout')} onPress={() => setLoggingOut(true)} /> : null}

      <Dialog visible={loggingOut} title={t('profile.logoutConfirm')} onClose={() => setLoggingOut(false)}>
        <Button
          kind="danger"
          label={t('profile.logout')}
          onPress={() => {
            setLoggingOut(false);
            void sessionRepository.signOut();
          }}
        />
        <Button kind="secondary" label={t('profile.cancel')} onPress={() => setLoggingOut(false)} />
      </Dialog>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  person: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    backgroundColor: colors.tile,
  },
  details: { flex: 1 },
  list: { gap: spacing.sm },
  phone: { writingDirection: 'ltr' },
});

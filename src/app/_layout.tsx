import '@/shared/i18n';

import {
  Alexandria_400Regular,
  Alexandria_500Medium,
  Alexandria_700Bold,
  useFonts,
} from '@expo-google-fonts/alexandria';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { WelcomeSplash } from '@/features/onboarding/welcome-splash';
import { SessionProvider, useSession } from '@/features/session/session-provider';
import { usePreferences } from '@/shared/i18n/preferences';
import { useApplyLanguage } from '@/shared/i18n/use-apply-language';
import { colors } from '@/shared/theme/tokens';

void SplashScreen.preventAutoHideAsync();

const WELCOME_MS = Platform.OS === 'web' ? 0 : 1500;

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </SessionProvider>
    </QueryClientProvider>
  );
}

function RootNavigator() {
  const [fontsLoaded, fontError] = useFonts({ Alexandria_400Regular, Alexandria_500Medium, Alexandria_700Bold });
  const languageReady = useApplyLanguage();
  const hasChosenLanguage = usePreferences((state) => state.hasChosenLanguage);
  const needsTutorial = usePreferences((state) => !state.hasSeenTutorial) && Platform.OS !== 'web';
  const session = useSession();
  const [welcomed, setWelcomed] = useState(WELCOME_MS === 0);

  // A font failure falls back to the system font instead of blocking the app.
  const ready = (fontsLoaded || fontError !== null) && languageReady && session.status !== 'loading';

  const needsPhoneCheck = session.status === 'signedIn' && !session.user.phoneVerified;

  useEffect(() => {
    if (!ready) return;
    void SplashScreen.hideAsync();
    const timer = setTimeout(() => setWelcomed(true), WELCOME_MS);
    return () => clearTimeout(timer);
  }, [ready]);

  if (!ready) return null;
  if (!welcomed) return <WelcomeSplash />;

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={!hasChosenLanguage} redirectTo={needsTutorial ? 'tutorial' : '(tabs)'}>
        <Stack.Screen name="language" />
      </Stack.Protected>
      <Stack.Protected guard={hasChosenLanguage} redirectTo="language">
        {/* Also covers a restart before the tutorial, as when choosing English reloads the app. */}
        <Stack.Protected guard={!needsTutorial} redirectTo="tutorial">
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="index" />
          <Stack.Screen name="models/index" />
          <Stack.Screen name="models/[modelId]" />
          <Stack.Screen name="reserve/[modelId]" />
          <Stack.Screen name="bookings/[bookingId]" />
          <Stack.Screen name="posts/[postId]" />
          <Stack.Screen name="info/[page]" />
          <Stack.Screen name="profile/settings" />
          <Stack.Protected guard={session.status === 'signedIn'} redirectTo="(tabs)">
            <Stack.Screen name="profile/edit" />
            <Stack.Screen name="profile/password" />
          </Stack.Protected>
        </Stack.Protected>
        <Stack.Screen name="tutorial" />
        <Stack.Protected
          guard={session.status === 'guest'}
          redirectTo={needsPhoneCheck ? 'verify-phone' : '(tabs)'}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={needsPhoneCheck} redirectTo="(tabs)">
          <Stack.Screen name="verify-phone" />
          <Stack.Screen name="change-phone" />
        </Stack.Protected>
      </Stack.Protected>
    </Stack>
  );
}

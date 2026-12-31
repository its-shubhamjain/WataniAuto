import { Tabs } from 'expo-router/js-tabs';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, layout, typography } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { Icon, type IconName } from '@/shared/ui/atoms/icon';

const tabIcon = (name: IconName) =>
  function TabIcon({ focused }: { focused: boolean }) {
    return <Icon name={name} color={focused ? colors.accent : colors.textMuted} />;
  };

export default function TabsLayout() {
  const { t } = useTranslation();
  const { bottom } = useSafeAreaInsets();
  // Wide screens navigate from the website header instead.
  const isMobile = useBreakpoint() === 'mobile';
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: typography.overline,
        tabBarStyle: isMobile
          ? { height: layout.tabBarHeight + bottom, backgroundColor: colors.surfaceEnd, borderTopColor: colors.border }
          : { display: 'none' },
        sceneStyle: { backgroundColor: colors.background },
      }}>
      <Tabs.Screen name="index" options={{ title: t('nav.home'), tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="explore" options={{ title: t('nav.explore'), tabBarIcon: tabIcon('compass') }} />
      <Tabs.Screen name="bookings" options={{ title: t('nav.bookings'), tabBarIcon: tabIcon('car-clock') }} />
      <Tabs.Screen name="profile" options={{ title: t('nav.profile'), tabBarIcon: tabIcon('account') }} />
    </Tabs>
  );
}

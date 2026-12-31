import { useEffect, type PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import photo from '@/assets/images/auth.jpg';
import { glassPanel } from '@/shared/theme/glass';
import { OnGlass } from '@/shared/theme/on-glass';
import { colors, layout, radius, spacing } from '@/shared/theme/tokens';
import { useBreakpoint } from '@/shared/theme/use-breakpoint';
import { AppText } from '@/shared/ui/atoms/app-text';
import { BackButton } from '@/shared/ui/atoms/back-button';
import { hideWebLoader } from '@/shared/ui/hide-web-loader';
import { PhotoBackdrop } from '@/shared/ui/molecules/photo-backdrop';
import { BrandBar } from '@/shared/ui/organisms/brand-bar';

type AuthFrameProps = PropsWithChildren<{ title: string; onBack?: () => void }>;

/** Shared look of every sign-in screen: a form at the bottom on phones, a panel at the end side on wide screens. */
export function AuthFrame({ title, onBack, children }: AuthFrameProps) {
  const breakpoint = useBreakpoint();
  const isMobile = breakpoint === 'mobile';
  const hasTopBar = isMobile && onBack !== undefined;
  useEffect(hideWebLoader, []);

  return (
    <SafeAreaView style={styles.page}>
      <PhotoBackdrop source={photo} look={isMobile ? 'blurred' : 'full'} mirrored />
      {isMobile ? null : <BrandBar raised />}
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {hasTopBar ? (
            <View style={styles.topBar}>
              <BackButton onPress={onBack} />
              <AppText variant="heading" accessibilityRole="header" align="center" style={styles.fill}>
                {title}
              </AppText>
              {/* As wide as the arrow, so the title stays centred. */}
              <View style={styles.balance} />
            </View>
          ) : null}
          {isMobile && !hasTopBar ? <BrandBar /> : null}
          <View style={[styles.body, isMobile ? styles.bodyMobile : styles.bodyWide, breakpoint === 'desktop' && styles.bodyDesktop]}>
            <View style={[styles.form, !isMobile && styles.panel]}>
              {hasTopBar ? null : (
                <View style={styles.title}>
                  {onBack ? <BackButton onPress={onBack} /> : null}
                  <AppText variant="display" accessibilityRole="header" style={styles.fill}>
                    {title}
                  </AppText>
                </View>
              )}
              <OnGlass value={!isMobile && Platform.OS === 'web'}>{children}</OnGlass>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  fill: { flex: 1 },
  scroll: { flexGrow: 1 },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, padding: spacing.sm },
  balance: { width: 32 },
  title: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  body: { flex: 1, padding: spacing.md },
  bodyMobile: { justifyContent: 'flex-end' },
  bodyWide: { justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: spacing.xxl },
  bodyDesktop: { paddingHorizontal: layout.siteGutter },
  form: { width: '100%', gap: spacing.sm },
  panel: { maxWidth: 500, padding: spacing.xl, borderRadius: radius.sm, ...glassPanel },
});

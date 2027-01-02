import type { PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, View } from 'react-native';

import { glassSheet } from '@/shared/theme/glass';
import { colors, radius, spacing } from '@/shared/theme/tokens';

import { AppText } from '../atoms/app-text';
import { IconButton } from '../atoms/icon-button';

type DialogProps = PropsWithChildren<{
  visible: boolean;
  title: string;
  onClose: () => void;
  placement?: 'center' | 'sheet' | 'side';
}>;

/** React Native's Modal closes on Escape and the Android back button through onRequestClose. */
export function Dialog({ visible, title, onClose, placement = 'center', children }: DialogProps) {
  const { t } = useTranslation();
  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <KeyboardAvoidingView behavior="padding" style={[styles.page, pages[placement]]}>
        <Pressable accessible={false} onPress={onClose} style={[styles.backdrop, placement === 'side' && styles.clear]} />
        <View style={[styles.box, boxes[placement]]}>
          <View style={[styles.top, placement === 'side' && styles.sideTop]}>
            <AppText variant={placement === 'side' ? 'title' : 'heading'} accessibilityRole="header" style={styles.title}>
              {title}
            </AppText>
            {placement === 'center' ? null : <IconButton icon="close" label={t('menu.close')} onPress={onClose} />}
          </View>
          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: colors.backdrop },
  box: {
    width: '100%',
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1 },
  /** The website menu leaves the page behind it as it is. */
  clear: { backgroundColor: 'transparent' },
  sideTop: { height: 88, borderBottomWidth: 1, borderBottomColor: colors.border },
});

const pages = StyleSheet.create({
  center: { justifyContent: 'center', alignItems: 'center', padding: spacing.md },
  sheet: { justifyContent: 'flex-end' },
  side: { alignItems: 'flex-end' },
});

const boxes = StyleSheet.create({
  center: { maxWidth: 440 },
  sheet: { paddingBottom: spacing.xl },
  side: {
    backgroundColor: 'transparent',
    ...glassSheet,
    flex: 1,
    maxWidth: 470,
    gap: 0,
    paddingVertical: 0,
    paddingHorizontal: spacing.xl,
    borderWidth: 0,
    borderRadius: 0,
  },
});

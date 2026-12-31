import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { colors, spacing } from '@/shared/theme/tokens';

import { Message } from '../molecules/message';

type QueryViewProps<Data> = { query: UseQueryResult<Data>; children: (data: Data) => ReactNode };

/** Handles loading and failure once, so screens only describe the loaded state. */
export function QueryView<Data>({ query, children }: QueryViewProps<Data>) {
  const { t } = useTranslation();
  if (query.data !== undefined) return children(query.data);
  if (query.isError) {
    return (
      <Message
        icon="cloud-alert-outline"
        text={t('state.failed')}
        action={{ label: t('state.retry'), onPress: () => void query.refetch() }}
      />
    );
  }
  return <ActivityIndicator accessibilityLabel={t('state.loading')} color={colors.accent} style={styles.spinner} />;
}

const styles = StyleSheet.create({ spinner: { padding: spacing.xxl } });

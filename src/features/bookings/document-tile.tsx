import { useMutation } from '@tanstack/react-query';
import * as ImagePicker from 'expo-image-picker';
import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';

import { canUpload, type BookingStatus, type DocumentStatus, type DocumentType } from '@/domain/booking';
import { colors } from '@/shared/theme/tokens';
import { AppText } from '@/shared/ui/atoms/app-text';
import { Button } from '@/shared/ui/atoms/button';
import { Card } from '@/shared/ui/atoms/card';

import { bookingRepository } from './booking-repository';

type DocumentTileProps = {
  bookingId: string;
  bookingStatus: BookingStatus;
  type: DocumentType;
  status: DocumentStatus;
};

const statusColor: Record<DocumentStatus, string> = {
  missing: colors.textMuted,
  uploaded: colors.warning,
  approved: colors.success,
  rejected: colors.errorText,
};

export function DocumentTile({ bookingId, bookingStatus, type, status }: DocumentTileProps) {
  const { t } = useTranslation();
  const upload = useMutation({
    mutationFn: async () => {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
      if (result.canceled) return;
      const [photo] = result.assets;
      await bookingRepository.uploadDocument(bookingId, type, {
        uri: photo.uri,
        contentType: photo.mimeType ?? 'image/jpeg',
      });
    },
  });
  const action = upload.isPending
    ? t('bookings.uploading')
    : status === 'missing'
      ? t('bookings.upload')
      : t('bookings.uploadAgain');

  return (
    <Card style={styles.tile}>
      <AppText variant="bodyLarge">{t(`bookings.${type}`)}</AppText>
      <AppText style={{ color: statusColor[status] }}>{t(`bookings.documentStatuses.${status}`)}</AppText>
      {upload.isError ? <AppText tone="error">{t('errors.unknown')}</AppText> : null}
      {canUpload(bookingStatus, status) ? (
        <Button kind="secondary" label={action} disabled={upload.isPending} onPress={() => upload.mutate()} />
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({ tile: { flexGrow: 1, flexBasis: 220 } });

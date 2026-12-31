import { z } from 'zod';

import {
  BOOKING_STATUSES,
  DOCUMENT_TYPES,
  type DocumentStatuses,
  type DocumentType,
} from '@/domain/booking';
import type { CarModel } from '@/features/catalogue/catalogue-repository';
import { getList } from '@/services/firebase/get-list';
import {
  auth,
  collection,
  db,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from '@/services/firebase/sdk';
import { uploadFile } from '@/services/firebase/upload-file';

export const CANCEL_REASONS = ['changedMind', 'otherCar', 'tooLong', 'other'] as const;
export type CancelReason = (typeof CANCEL_REASONS)[number];

const localizedText = z.object({ en: z.string(), ar: z.string() });

// Both SDKs return their own Timestamp class. Each has toDate(), which is all this needs.
const timestamp = z.custom<{ toDate: () => Date }>(
  (value) => typeof value === 'object' && value !== null && 'toDate' in value,
);

const bookingSchema = z.object({
  id: z.string(),
  modelId: z.string(),
  modelName: z.string(),
  brandName: localizedText,
  imageUrl: z.string().nullable(),
  price: z.number().int(),
  reserveFee: z.number().int(),
  status: z.enum(BOOKING_STATUSES),
  cancelReason: z.enum(CANCEL_REASONS).nullable().default(null),
  // Null for a moment on the device that wrote it, until the server sets the time.
  createdAt: timestamp.nullable().transform((value) => value?.toDate() ?? new Date()),
});

const documentSchema = z.object({ status: z.enum(['uploaded', 'approved', 'rejected']) });

export type Booking = z.infer<typeof bookingSchema>;

function currentUserId() {
  if (!auth.currentUser) throw new Error('Bookings need a signed-in user');
  return auth.currentUser.uid;
}

export const bookingRepository = {
  getMine: async (userId: string) => {
    const entries = await getList(
      query(collection(db, 'bookings'), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    );
    return entries.map((entry) => bookingSchema.parse(entry));
  },

  /** Null when the booking does not exist. Another customer's booking is an error, because the rules refuse it. */
  subscribe: (id: string, onChange: (booking: Booking | null) => void, onError: (error: Error) => void) =>
    onSnapshot(
      doc(db, 'bookings', id),
      (snapshot) => {
        const data = snapshot.data();
        onChange(data ? bookingSchema.parse({ id: snapshot.id, ...data }) : null);
      },
      onError,
    ),

  subscribeToDocuments: (id: string, onChange: (statuses: DocumentStatuses) => void, onError: (error: Error) => void) =>
    onSnapshot(
      collection(db, 'bookings', id, 'documents'),
      (snapshot) => {
        const statuses: DocumentStatuses = { nationalId: 'missing', drivingLicense: 'missing' };
        for (const entry of snapshot.docs) {
          const type = DOCUMENT_TYPES.find((name) => name === entry.id);
          if (type) statuses[type] = documentSchema.parse(entry.data()).status;
        }
        onChange(statuses);
      },
      onError,
    ),

  /** The rules compare the price and fee with the catalogue, so a changed app cannot set its own price. */
  create: async (model: CarModel) => {
    const reference = doc(collection(db, 'bookings'));
    await setDoc(reference, {
      userId: currentUserId(),
      modelId: model.id,
      modelName: model.name,
      brandName: model.brandName,
      imageUrl: model.imageUrl,
      price: model.price,
      reserveFee: model.reserveFee,
      status: 'booked',
      createdAt: serverTimestamp(),
    });
    return reference.id;
  },

  cancel: (id: string, cancelReason: CancelReason) =>
    updateDoc(doc(db, 'bookings', id), { status: 'cancelled', cancelReason, cancelledAt: serverTimestamp() }),

  uploadDocument: async (bookingId: string, type: DocumentType, file: { uri: string; contentType: string }) => {
    const path = `documents/${currentUserId()}/${bookingId}/${type}`;
    await uploadFile(path, file.uri, file.contentType);
    await setDoc(doc(db, 'bookings', bookingId, 'documents', type), {
      status: 'uploaded',
      path,
      uploadedAt: serverTimestamp(),
    });
  },
};

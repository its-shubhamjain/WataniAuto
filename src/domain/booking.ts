export const BOOKING_STATUSES = ['booked', 'confirmed', 'documentsVerified', 'scheduled', 'delivered', 'cancelled'] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const DOCUMENT_TYPES = ['nationalId', 'drivingLicense'] as const;
export type DocumentType = (typeof DOCUMENT_TYPES)[number];

export type DocumentStatus = 'missing' | 'uploaded' | 'approved' | 'rejected';
export type DocumentStatuses = Record<DocumentType, DocumentStatus>;

export type BookingStep = 'booked' | 'confirmed' | 'documentsUploaded' | 'documentsVerified' | 'scheduled' | 'delivered';

/** The same limits are enforced in firestore.rules. */
export const canCancel = (status: BookingStatus) => status === 'booked' || status === 'confirmed';

export const canUpload = (booking: BookingStatus, document: DocumentStatus) =>
  canCancel(booking) && document !== 'approved';

/** The timeline shown while tracking a booking. */
export function bookingSteps(status: BookingStatus, documents: DocumentStatuses): { step: BookingStep; done: boolean }[] {
  const reached = (target: BookingStatus) =>
    status !== 'cancelled' && BOOKING_STATUSES.indexOf(status) >= BOOKING_STATUSES.indexOf(target);
  const allSent = DOCUMENT_TYPES.every((type) => documents[type] === 'uploaded' || documents[type] === 'approved');

  return [
    { step: 'booked', done: true },
    { step: 'confirmed', done: reached('confirmed') },
    { step: 'documentsUploaded', done: allSent || reached('documentsVerified') },
    { step: 'documentsVerified', done: reached('documentsVerified') },
    { step: 'scheduled', done: reached('scheduled') },
    { step: 'delivered', done: reached('delivered') },
  ];
}

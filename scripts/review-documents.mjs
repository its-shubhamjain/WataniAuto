/**
 * Plays the part of staff, who have no admin panel in this project.
 *   node scripts/review-documents.mjs <booking-id> approve
 *   node scripts/review-documents.mjs <booking-id> reject drivingLicense
 *   node scripts/review-documents.mjs <booking-id> status scheduled
 */
import { args, db, target } from './firebase-admin.mjs';

const TYPES = ['nationalId', 'drivingLicense'];
const STATUSES = ['confirmed', 'documentsVerified', 'scheduled', 'delivered'];
const [bookingId, action, value] = args;
if (!bookingId) throw new Error('Add a booking id');

const booking = db.collection('bookings').doc(bookingId);

if (action === 'approve') {
  const batch = db.batch();
  for (const type of TYPES) batch.update(booking.collection('documents').doc(type), { status: 'approved' });
  batch.update(booking, { status: 'documentsVerified' });
  await batch.commit();
} else if (action === 'reject' && TYPES.includes(value)) {
  await booking.collection('documents').doc(value).update({ status: 'rejected' });
} else if (action === 'status' && STATUSES.includes(value)) {
  await booking.update({ status: value });
} else {
  throw new Error('Use: approve, reject <document>, or status <status>');
}
console.log(`Updated booking ${bookingId} in the ${target}`);

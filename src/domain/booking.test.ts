import { bookingSteps, canCancel, canUpload, type DocumentStatuses } from './booking';

const none: DocumentStatuses = { nationalId: 'missing', drivingLicense: 'missing' };
const done = (...args: Parameters<typeof bookingSteps>) =>
  bookingSteps(...args)
    .filter((entry) => entry.done)
    .map((entry) => entry.step);

test('a new booking has finished only its first step', () => {
  expect(done('booked', none)).toEqual(['booked']);
});

test('the upload step needs every document, and none rejected', () => {
  expect(done('booked', { ...none, nationalId: 'uploaded' })).not.toContain('documentsUploaded');
  expect(done('booked', { nationalId: 'approved', drivingLicense: 'rejected' })).not.toContain('documentsUploaded');
  expect(done('booked', { nationalId: 'approved', drivingLicense: 'uploaded' })).toContain('documentsUploaded');
});

test('a delivered booking has finished every step', () => {
  expect(done('delivered', none)).toHaveLength(6);
});

test('a cancelled booking shows no later progress', () => {
  expect(done('cancelled', none)).toEqual(['booked']);
});

test('bookings can be cancelled only before documents are verified', () => {
  expect(canCancel('confirmed')).toBe(true);
  expect(canCancel('documentsVerified')).toBe(false);
  expect(canCancel('cancelled')).toBe(false);
});

test('an approved document cannot be replaced', () => {
  expect(canUpload('booked', 'rejected')).toBe(true);
  expect(canUpload('booked', 'approved')).toBe(false);
  expect(canUpload('cancelled', 'missing')).toBe(false);
});

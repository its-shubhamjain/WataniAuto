# Requirements

**Deadline:** 31 December 2026

**Modules, in build order:** Onboarding, Home, My Bookings, Profile, Static Content.
Customise, checkout, compare, roadside assistance and referrals are extras, built only if confirmed.

**Deliverables:** source code, Android APK, iOS Simulator or development build, deployed website,
Firebase setup, technical documentation, summary of learning and AI use.

**Assumptions:** dark theme only, Arabic with right-to-left layouts, Alexandria in place of Sofia Pro,
sign-up inside the mobile app, 6-digit OTP, realistic sample data, simulated document approval.

## Known gaps

- The design has photos for seven of the sample cars. The other six show a placeholder.
- The Figma ID card pictures are left out, because they look like real people's documents.
- Mobile numbers can be Saudi (+966) or Indian (+91). The design's full country list is not built. The number is
  optional, and this demo sends codes only to its test numbers, so testing costs nothing.
- The 24-hour lock after 5 wrong codes needs a server function. Firebase's own attempt limit applies for now.
- The in-app reset page needs its address set in the Firebase console's email template.
- Reserve now opens a short confirmation page, not the full customise and checkout flow. Payment is simulated.
- Staff have no admin panel. `scripts/review-documents.mjs` plays their part.
- From the design, these are not built: the news pictures, the bookings filter, the brand strip in the
  website header, and notification settings.
- Not built: compare, roadside assistance, referrals, owned vehicles, notifications, contact form, profile photo.
- The legal pages hold sample text. Car prices and figures are samples, except the UNI-T price from the design.
- Deleting an account removes the profile and login. Its bookings and documents stay until staff remove them.
- Logging in from the reserve page returns to Home, not to the car.

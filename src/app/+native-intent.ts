/**
 * After its robot check, Firebase phone sign-in returns to the iPhone app through a link like
 * `app-1-…://firebaseauth/link?…`. Firebase has already used it, so it must not open as a page.
 */
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }): string | null {
  if (!/^[^:/?#]+:\/\/firebaseauth(\/|\?|$)/i.test(path)) return path;
  return initial ? '/' : null;
}

import { useCallback, useEffect, useState } from 'react';

/** Counts from an end time, not by ticks, so it stays right after the app has been in the background. */
export function useCountdown(seconds: number) {
  const [endsAt, setEndsAt] = useState(() => Date.now() + seconds * 1000);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, []);

  const restart = useCallback(() => setEndsAt(Date.now() + seconds * 1000), [seconds]);
  return { secondsLeft: Math.min(seconds, Math.max(0, Math.ceil((endsAt - now) / 1000))), restart };
}

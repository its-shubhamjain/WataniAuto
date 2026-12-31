import { useState } from 'react';

import { authErrorKey, type ErrorKey } from '../auth-error';

/** Runs one auth request at a time and keeps its error as a translation key. */
export function useSubmit() {
  const [pending, setPending] = useState(false);
  const [errorKey, setErrorKey] = useState<ErrorKey>();

  const submit = async (action: () => Promise<void>) => {
    setPending(true);
    setErrorKey(undefined);
    try {
      await action();
    } catch (error) {
      setErrorKey(authErrorKey(error));
    } finally {
      setPending(false);
    }
  };

  return { pending, errorKey, submit };
}

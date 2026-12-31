import { useEffect, useState } from 'react';

import { i18n } from '.';
import { applyDirection } from './direction';
import { usePreferences } from './preferences';

/** Loads the saved language, then keeps translations and layout direction in step with it. */
export function useApplyLanguage() {
  const language = usePreferences((state) => state.language);
  const [hydrated, setHydrated] = useState(usePreferences.persist.hasHydrated());

  useEffect(() => usePreferences.persist.onFinishHydration(() => setHydrated(true)), []);

  useEffect(() => {
    if (!hydrated) return;
    void i18n.changeLanguage(language);
    applyDirection(language);
  }, [hydrated, language]);

  return hydrated;
}

import { useEffect, useRef, useState } from 'react';

const OPEN_DELAY = 120;
const CLOSE_DELAY = 200;

/**
 * The brand under the pointer. The short waits stop the panel from flashing when the pointer only crosses
 * the brand row, and keep it open while the pointer moves from the row to the panel.
 */
export function useBrandPreview() {
  const [previewId, setPreviewId] = useState<string>();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (id: string | undefined, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPreviewId(id), delay);
  };

  return {
    previewId,
    open: (id: string) => change(id, OPEN_DELAY),
    keep: () => clearTimeout(timer.current),
    close: () => change(undefined, CLOSE_DELAY),
    closeNow: () => {
      clearTimeout(timer.current);
      setPreviewId(undefined);
    },
  };
}

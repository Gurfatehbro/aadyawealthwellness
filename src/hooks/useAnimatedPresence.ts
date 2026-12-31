import { useEffect, useState } from 'react';

/**
 * Keeps an overlay mounted briefly after `open` flips to false so exit
 * animations play smoothly instead of snapping out of the DOM.
 */
export function useAnimatedPresence(open: boolean, exitMs = 240): {
  shouldRender: boolean;
  isExiting: boolean;
} {
  const [shouldRender, setShouldRender] = useState(open);

  useEffect(() => {
    if (open) {
      setShouldRender(true);
      return;
    }
    if (!shouldRender) return;
    const timer = window.setTimeout(() => setShouldRender(false), exitMs);
    return () => window.clearTimeout(timer);
  }, [open, exitMs, shouldRender]);

  return {
    shouldRender: open || shouldRender,
    isExiting: !open && shouldRender,
  };
}

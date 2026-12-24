import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Open state for something that covers the page, so that the browser's Back button closes it.
 * Opening adds a history step without changing the address, and closing removes it.
 * Going forward to that step again, or reloading on it, leaves it closed.
 */
export const useHistoryStep = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Up to date between renders: a second close must not go back again and leave the page.
  const hasStep = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      hasStep.current = false;
      setIsOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const open = useCallback(() => {
    if (hasStep.current) return;
    hasStep.current = true;
    window.history.pushState({ covered: true }, '');
    setIsOpen(true);
  }, []);

  // The step is removed first, and `popstate` then closes it, as with the Back button.
  const close = useCallback(() => {
    if (!hasStep.current) return;
    hasStep.current = false;
    window.history.back();
  }, []);

  return [isOpen, open, close] as const;
};

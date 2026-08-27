'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type AiUiContextValue = {
  commandOpen: boolean;
  openCommand: () => void;
  closeCommand: () => void;
  toggleCommand: () => void;
};

const AiUiContext = createContext<AiUiContextValue | null>(null);

export function AiUiProvider({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const toggleCommand = useCallback(() => setCommandOpen((prev) => !prev), []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isMeta = event.metaKey || event.ctrlKey;
      if (isMeta && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = useMemo(
    () => ({ commandOpen, openCommand, closeCommand, toggleCommand }),
    [commandOpen, openCommand, closeCommand, toggleCommand],
  );

  return <AiUiContext.Provider value={value}>{children}</AiUiContext.Provider>;
}

export function useAiUi() {
  const ctx = useContext(AiUiContext);
  if (!ctx) {
    throw new Error('useAiUi must be used within an AiUiProvider');
  }
  return ctx;
}

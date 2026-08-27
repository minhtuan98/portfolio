'use client';

import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, MessageCircle, Search } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useAiUi } from '@/components/ai/ai-provider';

type CommandAction = {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  keywords: string[];
  run: () => void;
};

export function CommandBar() {
  const { commandOpen, closeCommand } = useAiUi();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: 'work',
        label: 'View Selected Work',
        hint: 'Home / Selected work',
        icon: <ArrowUpRight className="h-4 w-4" />,
        keywords: ['work', 'projects', 'selected', 'portfolio'],
        run: () => router.push('/#selected-work'),
      },
      {
        id: 'experience',
        label: 'View Experience',
        hint: 'Full career experience',
        icon: <ArrowUpRight className="h-4 w-4" />,
        keywords: ['experience', 'career', 'roles', 'timeline'],
        run: () => router.push('/experience'),
      },
      {
        id: 'resume',
        label: 'Download Resume',
        hint: 'Michael-Tran-Resume.txt',
        icon: <Download className="h-4 w-4" />,
        keywords: ['resume', 'cv', 'download'],
        run: () => {
          const link = document.createElement('a');
          link.href = '/Michael-Tran-Resume.txt';
          link.download = '';
          link.click();
        },
      },
      {
        id: 'contact',
        label: 'Contact Michael',
        hint: 'minhtuantdtu@gmail.com',
        icon: <MessageCircle className="h-4 w-4" />,
        keywords: ['contact', 'email', 'reach', 'hire'],
        run: () => {
          window.location.href = 'mailto:minhtuantdtu@gmail.com';
        },
      },
    ],
    [router],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((action) => action.label.toLowerCase().includes(q) || action.keywords.some((k) => k.includes(q)));
  }, [actions, query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      setHighlighted(0);
      const id = requestAnimationFrame(() => inputRef.current?.focus());
      return () => cancelAnimationFrame(id);
    }
  }, [commandOpen]);

  useEffect(() => setHighlighted(0), [query]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlighted((h) => Math.min(h + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const action = filtered[highlighted];
      if (action) {
        action.run();
        closeCommand();
      }
    } else if (event.key === 'Escape') {
      closeCommand();
    }
  }

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div className="palette-backdrop absolute inset-0" onClick={closeCommand} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="palette-panel relative mx-auto mt-[12vh] w-[92vw] max-w-[560px] rounded-[16px] p-2"
          >
            <div className="flex items-center gap-3 border-b border-[rgba(255,255,255,0.08)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search actions…"
                aria-label="Command menu search"
                className="w-full bg-transparent text-sm text-white placeholder:text-[var(--muted)] focus:outline-none"
              />
              <span className="data-kicker hidden shrink-0 sm:inline">Esc</span>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <div className="px-3 py-3 text-sm text-[var(--muted)]">No matching actions.</div>
              )}
              {filtered.map((action, index) => (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setHighlighted(index)}
                  onClick={() => {
                    action.run();
                    closeCommand();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-[10px] px-3 py-3 text-left text-sm transition ${
                    highlighted === index ? 'bg-[rgba(255,255,255,0.07)] text-white' : 'text-[var(--muted-strong)]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={highlighted === index ? 'text-[var(--accent-strong)]' : 'text-[var(--muted)]'}>{action.icon}</span>
                    {action.label}
                  </span>
                  <span className="data-kicker hidden sm:inline">{action.hint}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PageContainer } from '@/components/ui';
import { useAiUi } from '@/components/ai/ai-provider';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#selected-work', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/ai-lab', label: 'AI Lab' },
];

export function Navbar() {
  const pathname = usePathname();
  const { openCommand } = useAiUi();
  const [open, setOpen] = useState(false);

  return (
    <header className="app-topbar sticky top-0 z-40">
      <PageContainer className="flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-gradient-to-br from-[var(--accent)] to-[var(--cyan)] text-[12px] font-semibold text-[var(--accent-ink)]">
            MT
          </span>
          <span className="hidden text-sm font-medium !text-white sm:inline">Michael Trần</span>
          <span className="live-dot hidden h-1.5 w-1.5 rounded-full bg-[var(--cyan)] sm:inline-flex" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition !text-[rgba(230,239,255,0.68)] hover:!text-white ${active ? '!text-white' : ''}`}
              >
                <span className={active ? 'signal-line' : ''}>{item.label}</span>
              </Link>
            );
          })}
          <a className="text-sm !text-[rgba(230,239,255,0.68)] transition hover:!text-white" href="/Michael-Tran-Resume.txt" download>
            Resume
          </a>
          <button
            type="button"
            onClick={openCommand}
            aria-label="Open command menu"
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--border)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1.5 text-[11px] text-[var(--muted-strong)] transition hover:border-[var(--border-strong)] hover:text-white"
          >
            <span>⌘</span>
            <span>K</span>
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommand}
            aria-label="Open command menu"
            className="rounded-[8px] border border-[rgba(255,255,255,0.16)] p-2 !text-white"
          >
            <span className="text-xs">⌘K</span>
          </button>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setOpen((prev) => !prev)}
            className="rounded-[8px] border border-[rgba(255,255,255,0.16)] p-2 !text-white"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </PageContainer>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div className="palette-backdrop absolute inset-0" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="palette-panel relative mx-4 mt-4 rounded-[16px] p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium !text-white">Menu</span>
                <button type="button" aria-label="Close navigation" onClick={() => setOpen(false)} className="rounded-full p-1.5 !text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-[10px] px-3 py-2.5 text-sm !text-[rgba(230,239,255,0.75)] transition hover:bg-[rgba(255,255,255,0.05)] hover:!text-white"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href="/Michael-Tran-Resume.txt"
                  download
                  onClick={() => setOpen(false)}
                  className="rounded-[10px] px-3 py-2.5 text-sm !text-[rgba(230,239,255,0.75)] transition hover:bg-[rgba(255,255,255,0.05)] hover:!text-white"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function clamp(value: number, limit: number) {
  return Math.max(-limit, Math.min(limit, value));
}

export function PageContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[var(--max-width)] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`py-10 sm:py-14 ${className}`}>{children}</section>;
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="mb-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--muted)]">{children}</div>;
}

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 18, stiffness: 260, mass: 0.4 });
  const springY = useSpring(y, { damping: 18, stiffness: 260, mass: 0.4 });

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(clamp((event.clientX - (rect.left + rect.width / 2)) * 0.25, 8));
    y.set(clamp((event.clientY - (rect.top + rect.height / 2)) * 0.4, 6));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const isPrimary = variant === 'primary';
  const className = isPrimary
    ? 'glow-btn glow-btn-primary bg-[var(--accent)] !text-[var(--accent-ink)] border border-[var(--accent-strong)] shadow-[0_16px_35px_rgba(184,239,56,0.18)] hover:bg-[var(--accent-strong)]'
    : 'glow-btn glow-btn-secondary border border-[var(--border)] bg-[rgba(255,255,255,0.05)] !text-[var(--foreground)] hover:border-[var(--border-strong)] hover:bg-[rgba(255,255,255,0.09)]';

  const content = (
    <motion.span
      style={reduce ? undefined : { x: springX, y: springY }}
      className="inline-flex items-center gap-2"
    >
      {children}
      <ArrowUpRight className="h-4 w-4" />
    </motion.span>
  );

  if (external) {
    return (
      <a
        className={`inline-flex items-center justify-center rounded-[6px] px-5 py-3 text-sm font-medium transition duration-200 ${className}`}
        href={href}
        target="_blank"
        rel="noreferrer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      className={`inline-flex items-center justify-center rounded-[6px] px-5 py-3 text-sm font-medium transition duration-200 ${className}`}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {content}
    </Link>
  );
}

export function Avatar({ src, initials = 'MT' }: { src?: string; initials?: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 opacity-40"
        style={{
          background: 'conic-gradient(from 0deg, rgba(184,239,56,0.14), rgba(79,216,255,0.1), rgba(169,155,255,0.12), rgba(184,239,56,0.14))',
          borderRadius: '999px',
          filter: 'blur(32px)',
          animation: 'orbit-spin 40s linear infinite',
        }}
      />
      <div className="portrait-frame scanline relative h-full w-full">
        {src ? (
          <Image src={src} alt="Michael Trần" fill sizes="320px" className="object-cover" priority />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(circle at 30% 20%, rgba(184,239,56,0.22), transparent 55%)' }}
            />
            <span className="relative text-[96px] font-medium tracking-[-0.06em] text-[var(--foreground)]">{initials}</span>
            <span className="live-dot absolute right-8 top-8 h-2.5 w-2.5 rounded-full bg-[var(--cyan)]" />
          </div>
        )}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-[rgba(184,239,56,0.5)]" />
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-[rgba(184,239,56,0.5)]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-[rgba(184,239,56,0.5)]" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-[rgba(184,239,56,0.5)]" />
      </div>
    </div>
  );
}

export function AnimatedMetric({ value, className = '' }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (reduce || !isInView) return;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(`${latest.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [isInView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

export function InteractiveTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
      {children}
    </span>
  );
}

export function InsightBlock({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="panel panel-hover rounded-[20px] p-6">
      <div className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">{eyebrow}</div>
      <h3 className="text-2xl font-medium tracking-[-0.05em] text-[var(--foreground)]">{title}</h3>
      <p className="mt-4 max-w-xl text-base leading-7 text-[var(--muted-strong)]">{body}</p>
    </div>
  );
}

export function DecisionBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="panel panel-hover rounded-[20px] p-6 sm:p-8">
      <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Decision</div>
      <h3 className="mt-4 text-2xl font-medium tracking-[-0.05em] text-[var(--foreground)]">{title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted-strong)]">{body}</p>
    </div>
  );
}

export function OutcomeBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[20px] border border-[rgba(79,216,255,0.28)] bg-[rgba(79,216,255,0.06)] p-6 sm:p-8">
      <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--cyan)]">Impact</div>
      <h3 className="mt-4 text-2xl font-medium tracking-[-0.05em] text-[var(--foreground)]">{title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted-strong)]">{body}</p>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-12 sm:py-16">
      <PageContainer>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[560px]">
            <span className="data-kicker">System note</span>
            <h2 className="gradient-text mt-4 text-[32px] leading-[1.02] tracking-[-0.05em] sm:text-[46px]">Let&apos;s make the complex useful.</h2>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.03)] px-3.5 py-1.5">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" />
              <span className="data-kicker text-[var(--muted-strong)]">Available for — Product Leadership / AI Product / Product Strategy</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="mailto:minhtuantdtu@gmail.com">Start a conversation</Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Michael Trần</div>
            <div className="mt-2 text-sm text-[var(--muted)]">Product Manager • AI-native product direction</div>
          </div>
          <div className="flex items-center gap-5 text-sm text-[var(--muted-strong)]">
            <a className="signal-line" href="mailto:minhtuantdtu@gmail.com">Email</a>
            <a className="signal-line" href="https://www.linkedin.com/in/tuantran0407" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="signal-line" href="/Michael-Tran-Resume.txt" download>Resume</a>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}

'use client';

import { motion, useReducedMotion } from 'framer-motion';

const signals = [
  { label: 'Product Strategy' },
  { label: 'Execution' },
  { label: 'Stakeholder Alignment' },
  { label: 'AI Product Thinking' },
  { label: 'B2B SaaS' },
];

const positions = [
  { x: 50, y: 10 },
  { x: 88.5, y: 37.4 },
  { x: 73.5, y: 82.6 },
  { x: 26.5, y: 82.6 },
  { x: 11.5, y: 37.4 },
];

export function ProfileSignal() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 opacity-50"
        style={{
          background: 'conic-gradient(from 0deg, rgba(184,239,56,0.16), rgba(79,216,255,0.1), rgba(169,155,255,0.14), rgba(184,239,56,0.16))',
          borderRadius: '999px',
          filter: 'blur(46px)',
          animation: reduce ? undefined : 'orbit-spin 30s linear infinite',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-[4%] rounded-full border border-dashed border-[rgba(151,190,255,0.16)]"
        style={{ animation: reduce ? undefined : 'orbit-spin 120s linear infinite' }}
      />
      <div aria-hidden="true" className="absolute inset-[19%] rounded-full border border-[rgba(151,190,255,0.12)]" />
      <div aria-hidden="true" className="absolute inset-[34%] rounded-full border border-[rgba(151,190,255,0.1)]" />

      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="signal-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(184,239,56,0.55)" />
            <stop offset="100%" stopColor="rgba(79,216,255,0.15)" />
          </linearGradient>
        </defs>
        {positions.map((pos, index) => (
          <motion.line
            key={index}
            x1="50%"
            y1="50%"
            x2={`${pos.x}%`}
            y2={`${pos.y}%`}
            stroke="url(#signal-gradient)"
            strokeWidth={1}
            strokeDasharray="4 5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            className={reduce ? undefined : 'signal-flow'}
            style={reduce ? undefined : { animationDelay: `${index * 0.35}s` }}
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(184,239,56,0.4)] bg-[rgba(8,12,9,0.92)] backdrop-blur">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(184,239,56,0.4), transparent 70%)',
            animation: reduce ? undefined : 'core-pulse 2.6s ease-in-out infinite',
          }}
        />
        <span className="relative text-[13px] font-semibold tracking-[-0.02em] text-white">MT</span>
      </div>

      {signals.map((signal, index) => (
        <motion.div
          key={signal.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.65 + index * 0.12, ease: 'easeOut' }}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: `${positions[index].x}%`, top: `${positions[index].y}%` }}
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full border border-[var(--accent-strong)] bg-[var(--accent)]"
            style={reduce ? undefined : { animation: `node-breathe 3s ease-in-out ${index * 0.3}s infinite` }}
          />
          <span className="max-w-[84px] whitespace-normal rounded-full border border-[var(--border)] bg-[rgba(8,12,10,0.88)] px-2.5 py-1 text-center text-[10px] font-medium uppercase leading-[1.3] tracking-[0.05em] text-[var(--muted-strong)] backdrop-blur">
            {signal.label}
          </span>
        </motion.div>
      ))}

      <div className="absolute inset-x-0 -bottom-2 flex justify-center">
        <span className="data-kicker">AI Profile Signal</span>
      </div>
    </div>
  );
}

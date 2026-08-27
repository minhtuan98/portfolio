'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Fragment, useMemo } from 'react';

export function AssistantAvatar({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dimension = size === 'sm' ? 'h-6 w-6' : 'h-8 w-8';
  return (
    <span className={`relative inline-flex ${dimension} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--cyan)]`}>
      <span className="live-dot absolute inset-0 rounded-full" />
      <span className="relative h-2 w-2 rounded-full bg-white" />
    </span>
  );
}

export function AssistantLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <AssistantAvatar size="sm" />
      <span className="data-kicker text-[var(--muted)]">{children}</span>
    </div>
  );
}

type StreamTextProps = {
  text: string;
  as?: 'p' | 'h1' | 'h2' | 'div' | 'span';
  className?: string;
  wordDelay?: number;
  startDelay?: number;
  cursor?: boolean;
};

export function StreamText({ text, as = 'p', className = '', wordDelay = 0.026, startDelay = 0, cursor = false }: StreamTextProps) {
  const reduce = useReducedMotion();
  const words = useMemo(() => text.split(' '), [text]);
  const Tag = as as keyof React.JSX.IntrinsicElements;

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <motion.span
            initial={{ opacity: 0, filter: 'blur(3px)', y: 4 }}
            whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.3, delay: startDelay + i * wordDelay }}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
      {cursor && <span className="stream-cursor" aria-hidden="true" />}
    </Tag>
  );
}

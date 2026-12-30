'use client';

import { useEffect, useRef } from 'react';
import { swap } from '@/lib/text-motion.mjs';

const roles = [
  'Backend & security engineer',
  'Full-Stack Developer',
  'Ai driven jack of all trades😛',
];

export default function RoleTicker() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return (swap(ref.current!, roles, { hold: 3650 }) as { stop(): void }).stop;
  }, []);

  return (
    <p className="text-muted-foreground mt-0.5 text-lg leading-tight font-normal tracking-[-0.02em]">
      <span ref={ref} aria-hidden="true">
        {roles[0]}
      </span>
      <span className="sr-only">
        Backend &amp; security engineer, Full-Stack Developer, AI driven jack of all trades
      </span>
    </p>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { scramble } from '@/lib/text-motion.mjs';

const roles = [
  'Backend & security engineer',
  'Full-Stack Developer',
  'Ai driven jack of all trades😛',
];

export default function RoleTicker() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!;
    const hold = 3650;
    let stopped = false;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;

    const step = async () => {
      if (stopped) return;
      if (!document.hidden) {
        i = (i + 1) % roles.length;
        const [driver] = scramble(el, roles[i]);
        await driver.finished;
        if (stopped) return;
      }
      t = setTimeout(step, hold);
    };

    t = setTimeout(step, hold);
    return () => { stopped = true; clearTimeout(t); };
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

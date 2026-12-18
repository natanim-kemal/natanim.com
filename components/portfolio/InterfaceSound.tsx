'use client';

import { useEffect } from 'react';

let ctx: AudioContext | null = null;

function tick() {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    ctx ??= new Ctx();
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;
    const note = (freq: number, start: number, fadeAt: number, stopAt: number) => {
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0, start);
      gain.gain.exponentialRampToValueAtTime(0.112, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, fadeAt);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(stopAt);
    };
    note(990, now, now + 0.07, now + 0.1);
    note(660, now + 0.07, now + 0.16, now + 0.19);
  } catch {
    return;
  }
}

export default function InterfaceSound() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Next's Link calls preventDefault for client navigation, so defaultPrevented
      // cannot be a reason to stay silent here.
      if (localStorage.getItem('sound') === 'off') return;
      const el =
        e.target instanceof Element
          ? e.target.closest(
              'a[href], button, [role="button"], summary, select, input[type="checkbox"], input[type="radio"], input[type="submit"]'
            )
          : null;
      if (!el || (el as HTMLButtonElement).disabled) return;
      if (el.getAttribute('aria-disabled') === 'true') return;
      tick();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

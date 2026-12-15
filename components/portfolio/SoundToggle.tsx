'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import Tip from '@/components/portfolio/Tip';

let ctx: AudioContext | null = null;

function tick() {
  try {
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    ctx ??= new Ctx();
    if (ctx.state === 'suspended') void ctx.resume();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1150, t);
    osc.frequency.exponentialRampToValueAtTime(480, t + 0.06);
    gain.gain.setValueAtTime(0.04, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  } catch {
    // no audio available, stay silent
  }
}

export default function SoundToggle() {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => {
    setOn(localStorage.getItem('sound') !== 'off');
    const onDown = (e: PointerEvent) => {
      if (localStorage.getItem('sound') === 'off') return;
      const el =
        e.target instanceof Element
          ? e.target.closest('a, button, [role="button"], input, textarea, select')
          : null;
      if (el) tick();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, []);

  const toggle = () => {
    const next = !on;
    localStorage.setItem('sound', next ? 'on' : 'off');
    setOn(next);
    if (next) tick();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on === false ? 'Unmute interface sound' : 'Mute interface sound'}
      aria-pressed={on === false}
      className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring group relative flex size-7 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      {on === false ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      <Tip label={on === false ? 'Sound off' : 'Sound on'} />
    </button>
  );
}

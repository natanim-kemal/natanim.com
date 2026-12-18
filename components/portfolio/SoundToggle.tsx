'use client';

import { useEffect, useState } from 'react';
import { setEnabled, unlock } from '@anaarsonist/ruido';
import { Volume2, VolumeX } from 'lucide-react';
import Tip from '@/components/portfolio/Tip';

export default function SoundToggle() {
  const [on, setOn] = useState<boolean | null>(null);

  useEffect(() => {
    setOn(localStorage.getItem('sound') !== 'off');
  }, []);

  const toggle = () => {
    const next = !on;
    localStorage.setItem('sound', next ? 'on' : 'off');
    setEnabled(next);
    if (next) void unlock();
    setOn(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-ruido="toggle"
      aria-label={on === false ? 'Unmute interface sound' : 'Mute interface sound'}
      aria-pressed={on === false}
      className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring group relative flex size-7 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      {on === false ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      <Tip label={on === false ? 'Sound off' : 'Sound on'} />
    </button>
  );
}

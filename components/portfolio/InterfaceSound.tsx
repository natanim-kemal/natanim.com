'use client';

import { useEffect } from 'react';
import { play, setEnabled, setVolume, unlock } from '@anaarsonist/ruido';
import { useBind } from '@anaarsonist/ruido/react';

const trigger =
  'a[href], button, [role="button"], summary, select, input[type="checkbox"], input[type="radio"], input[type="submit"]';

export default function InterfaceSound() {
  useBind();

  useEffect(() => {
    setEnabled(localStorage.getItem('sound') !== 'off');
    setVolume(0.8);
    const unlockOnce = () => void unlock();
    window.addEventListener('pointerdown', unlockOnce, { once: true });
    const fallback = (e: MouseEvent) => {
      if (localStorage.getItem('sound') === 'off') return;
      const el = e.target instanceof Element ? e.target.closest(trigger) : null;
      if (!el || el.closest('[data-ruido]')) return;
      if ((el as HTMLButtonElement).disabled) return;
      if (el.getAttribute('aria-disabled') === 'true') return;
      play('tap', { emphasis: 'subtle' });
    };
    document.addEventListener('click', fallback);
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      document.removeEventListener('click', fallback);
    };
  }, []);

  return null;
}

'use client';

import { useEffect } from 'react';
import { setEnabled, setVolume } from '@anaarsonist/ruido';
import { useBind } from '@anaarsonist/ruido/react';

export default function InterfaceSound() {
  useBind();

  useEffect(() => {
    setEnabled(localStorage.getItem('sound') !== 'off');
    setVolume(0.8);
  }, []);

  return null;
}

'use client';

import { useEffect, useState } from 'react';

const versions = ['v1', 'v2'] as const;
type Version = (typeof versions)[number];

export default function SkinToggle() {
  const [skin, setSkin] = useState<Version>('v2');

  useEffect(() => {
    setSkin(document.documentElement.dataset.skin === 'v1' ? 'v1' : 'v2');
  }, []);

  const pick = (next: Version) => {
    document.documentElement.dataset.skin = next;
    localStorage.setItem('skin', next);
    setSkin(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label="Site version"
      className="bg-muted flex items-center rounded-full p-0.5 text-[11px] font-medium"
    >
      {versions.map((v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={skin === v}
          onClick={() => pick(v)}
          className={`rounded-full px-2 py-0.5 uppercase transition-colors ${
            skin === v
              ? 'bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {v}
        </button>
      ))}
    </div>
  );
}

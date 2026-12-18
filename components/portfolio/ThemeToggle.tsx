'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const setTheme = (next: 'light' | 'dark') => {
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem('theme', next);
    setDark(next === 'dark');
  };

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className="bg-muted relative flex shrink-0 rounded-full p-0.5"
    >
      <span
        aria-hidden
        className="bg-card absolute top-0.5 left-0.5 size-6 rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.10)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:translate-x-6"
      />
      <button
        type="button"
        role="radio"
        aria-checked={dark === false}
        aria-label="Light theme"
        data-ruido="toggle"
        onClick={() => setTheme('light')}
        className="text-foreground dark:text-muted-foreground relative z-10 grid size-6 place-items-center rounded-full transition-colors duration-[250ms]"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={dark === true}
        aria-label="Dark theme"
        data-ruido="toggle"
        onClick={() => setTheme('dark')}
        className="text-muted-foreground dark:text-foreground relative z-10 grid size-6 place-items-center rounded-full transition-colors duration-[250ms]"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{ transform: 'scale(0.88) rotate(30deg)' }}
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}

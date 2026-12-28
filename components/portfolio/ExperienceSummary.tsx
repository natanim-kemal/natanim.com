'use client';

import { Fragment, useId, useSyncExternalStore } from 'react';
import type { Detail } from '@/lib/portfolio';

let activeId: string | null = null;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export default function ExperienceSummary({
  summary,
  details,
}: {
  summary: string;
  details?: readonly Detail[];
}) {
  const id = useId();
  const open =
    useSyncExternalStore(subscribe, () => activeId, () => null) === id;

  if (!details?.length) {
    return <p className="text-foreground/75 mt-1 text-[13px] leading-[1.65]">{summary}</p>;
  }

  return (
    <div className="mt-1">
      <button
        type="button"
        onClick={() => {
          activeId = open ? null : id;
          listeners.forEach((listener) => listener());
        }}
        aria-expanded={open}
        className="group focus-visible:ring-ring flex w-full cursor-pointer items-start text-left focus-visible:ring-2 focus-visible:outline-none"
      >
        <span className="text-foreground/75 group-hover:text-foreground text-[13px] leading-[1.65] transition-colors">
          {summary}
        </span>
      </button>
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <ul
            className={`mt-2 flex flex-col gap-1.5 transition-all duration-300 ease-out ${
              open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            {details.map((item, index) => (
              <li key={index} className="text-foreground/75 flex gap-2 text-[13px] leading-[1.65]">
                <span aria-hidden className="text-muted-foreground">
                  -
                </span>
                <span>
                  {typeof item === 'string'
                    ? item
                    : item.map((part, partIndex) =>
                        typeof part === 'string' ? (
                          <Fragment key={partIndex}>{part}</Fragment>
                        ) : (
                          <a
                            key={partIndex}
                            href={part.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-border underline-offset-2 transition-colors hover:text-foreground hover:decoration-foreground"
                          >
                            {part.label}
                          </a>
                        ),
                      )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

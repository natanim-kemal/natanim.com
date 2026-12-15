'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export default function ExperienceSummary({
  summary,
  details,
}: {
  summary: string;
  details?: readonly string[];
}) {
  const [open, setOpen] = useState(false);

  if (!details?.length) {
    return <p className="text-muted-foreground mt-1.5 text-[13px] leading-relaxed">{summary}</p>;
  }

  return (
    <div className="mt-1.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="group focus-visible:ring-ring flex w-full cursor-pointer items-start gap-1.5 text-left focus-visible:ring-2 focus-visible:outline-none"
      >
        <ChevronRight
          className={`text-muted-foreground group-hover:text-foreground mt-1 size-3 shrink-0 transition-transform duration-300 ${
            open ? 'rotate-90' : ''
          }`}
        />
        <span className="text-muted-foreground group-hover:text-foreground text-[13px] leading-relaxed transition-colors">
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
            className={`mt-1.5 ml-1 flex flex-col gap-1 pl-3.5 transition-all duration-300 ease-out ${
              open ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            {details.map((item) => (
              <li
                key={item}
                className="text-muted-foreground before:text-foreground/40 relative text-[13px] leading-relaxed before:absolute before:-left-3.5 before:content-['-']"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

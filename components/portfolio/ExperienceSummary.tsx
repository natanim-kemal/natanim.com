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
          className={`text-muted-foreground group-hover:text-foreground mt-1 size-3 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-90' : ''
          }`}
        />
        <span className="text-muted-foreground text-[13px] leading-relaxed">{summary}</span>
      </button>
      {open && (
        <ul className="mt-1.5 ml-1 flex flex-col gap-1 pl-3.5">
          {details.map((item) => (
            <li
              key={item}
              className="text-muted-foreground before:text-foreground/40 relative text-[13px] leading-relaxed before:absolute before:-left-3.5 before:content-['-']"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

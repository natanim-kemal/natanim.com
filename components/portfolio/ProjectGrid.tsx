'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from '@/components/portfolio/ProjectCard';
import { SectionIcon } from '@/components/portfolio/SectionIcon';
import type { Project } from '@/lib/portfolio';

const navButton =
  'flex size-7 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollBy = (direction: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 400) + 12;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const track = () => {
    const el = strip.current;
    if (!el) return;
    const center = el.getBoundingClientRect().x + el.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    [...el.children].forEach((child, index) => {
      const box = child.getBoundingClientRect();
      const distance = Math.abs(box.x + box.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive(best);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex flex-col items-start gap-1 text-[#c92a2a] dark:text-[#f26d6d]">
          <SectionIcon name="selected-work" className="size-6" />
          <div className="flex items-baseline gap-2">
            <h2 className="text-[13px]">Selected work</h2>
            <span className="text-muted-foreground text-[12px] tabular-nums">
              {active + 1}/{projects.length}
            </span>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Previous work"
            data-ruido="select"
            onClick={() => scrollBy(-1)}
            className={navButton}
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next work"
            data-ruido="select"
            onClick={() => scrollBy(1)}
            className={navButton}
          >
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={strip}
        onScroll={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[max(0px,calc((100%_+_40px_-_min(85vw,520px))_/_2))] pb-1"
      >
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

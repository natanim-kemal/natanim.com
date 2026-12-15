'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from '@/components/portfolio/ProjectCard';
import type { Project } from '@/lib/portfolio';

const navButton =
  'flex size-7 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const strip = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 400) + 12;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-muted-foreground flex items-center gap-2 text-[13px]">
          <span aria-hidden className="size-1.5 rounded-full bg-[#e5484d]" />
          Selected work
        </h2>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Previous work"
            onClick={() => scrollBy(-1)}
            className={navButton}
          >
            <ArrowLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next work"
            onClick={() => scrollBy(1)}
            className={navButton}
          >
            <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={strip}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1"
      >
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </div>
  );
}

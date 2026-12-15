import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/portfolio';
import { skillColors, skillIcons, skillImages } from '@/lib/tech-icons';

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.href ?? project.source;

  return (
    <article className="group bg-secondary/60 w-[min(85vw,520px)] shrink-0 snap-center rounded-xl p-2.5">
      <div className="bg-muted relative aspect-video w-full overflow-hidden rounded-lg border">
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          quality={85}
          sizes="(min-width: 640px) 500px, 85vw"
          className={`object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]${project.darkImage ? 'dark:hidden' : ''}`}
        />
        {project.darkImage && (
          <Image
            src={project.darkImage}
            alt={`${project.name} preview`}
            fill
            quality={85}
            sizes="(min-width: 640px) 500px, 85vw"
            className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] dark:block"
          />
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="text-[15px] leading-tight font-medium">{project.name}</h3>
          <p className="text-foreground/70 mt-1 line-clamp-2 text-[13px] leading-relaxed">
            {project.description}
          </p>
        </div>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name}`}
            className="text-muted-foreground group-hover:border-foreground group-hover:text-foreground focus-visible:ring-ring mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <ArrowUpRight className="size-3.5" />
          </a>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-1 px-0.5">
        {project.tags.map((tag) => {
          const Icon = skillIcons[tag];
          const image = skillImages[tag];
          return (
            <span
              key={tag}
              className="group/chip border-border relative flex size-5 items-center justify-center rounded border"
            >
              {image ? (
                <Image
                  src={image}
                  alt=""
                  width={12}
                  height={12}
                  className="size-3 object-contain"
                />
              ) : Icon ? (
                <Icon
                  aria-hidden
                  className="size-3"
                  style={{ color: skillColors[tag] || 'currentColor' }}
                />
              ) : (
                <span className="size-1 rounded-full bg-current" />
              )}
              <span className="sr-only">{tag}</span>
              <span
                aria-hidden
                className="bg-primary text-primary-foreground pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 translate-y-1 scale-95 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap opacity-0 shadow-lg transition-all duration-150 group-hover/chip:translate-y-0 group-hover/chip:scale-100 group-hover/chip:opacity-100 group-hover/chip:delay-100"
              >
                {tag}
              </span>
            </span>
          );
        })}
      </div>
    </article>
  );
}

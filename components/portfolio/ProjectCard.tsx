import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/portfolio';
import { skillColors, skillIcons, skillImages } from '@/lib/tech-icons';
import Tip from '@/components/portfolio/Tip';

export default function ProjectCard({ project }: { project: Project }) {
  const href = project.href ?? project.source;

  return (
    <article className="group bg-secondary/60 w-[85vw] max-w-[520px] shrink-0 snap-start rounded-xl p-2.5">
      <div className="bg-muted relative aspect-[4/3] w-full overflow-hidden rounded-lg border">
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 640px) 520px, 85vw"
          className={`object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]${project.darkImage ? 'dark:hidden' : ''}`}
        />
        {project.darkImage && (
          <Image
            src={project.darkImage}
            alt={`${project.name} preview`}
            fill
            sizes="(min-width: 640px) 520px, 85vw"
            className="hidden object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] dark:block"
          />
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3 px-0.5">
        <div className="min-w-0">
          <h3 className="text-[15px] leading-tight font-medium">{project.name}</h3>
          <p className="text-muted-foreground mt-1 line-clamp-2 text-[13px] leading-relaxed">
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
              <Tip label={tag} />
            </span>
          );
        })}
      </div>
    </article>
  );
}

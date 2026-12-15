import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArrowUpRight, Award, Mail, MapPin, PenLine, Star, Trophy } from 'lucide-react';
import { SiUpwork } from 'react-icons/si';
import { FaGithub, FaLinkedinIn, FaTelegram, FaXTwitter } from 'react-icons/fa6';
import Link from 'next/link';
import LocalTime from '@/components/portfolio/LocalTime';
import ContactButton from '@/components/portfolio/ContactButton';
import ExperienceSummary from '@/components/portfolio/ExperienceSummary';
import ProjectGrid from '@/components/portfolio/ProjectGrid';
import Reveal from '@/components/portfolio/Reveal';
import ThemeToggle from '@/components/portfolio/ThemeToggle';
import Tip from '@/components/portfolio/Tip';
import { skillColors, skillIcons, skillImages } from '@/lib/tech-icons';
import { education, experience, openSource, profile, projects, skillGroups } from '@/lib/portfolio';

const primaryButton =
  'inline-flex h-8 items-center gap-2 rounded-full bg-primary px-3 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const secondaryButton =
  'inline-flex h-8 items-center gap-2 rounded-full border px-3 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const inlineLink =
  'font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground';
const row = 'group -mx-2 gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/60';

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-ring group relative flex size-7 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      {children}
      <Tip label={label} />
    </a>
  );
}

function UpworkLink({ className, iconOnly = false }: { className: string; iconOnly?: boolean }) {
  return (
    <a
      href={profile.upwork}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hire me on Upwork"
      className={iconOnly ? `${className} group relative` : className}
    >
      {iconOnly ? (
        <>
          <SiUpwork aria-hidden className="size-3.5" style={{ color: '#14a800' }} />
          <ArrowUpRight className="text-muted-foreground size-3" />
          <Tip label="Hire me on Upwork" />
        </>
      ) : (
        <>
          Hire me on
          <SiUpwork aria-hidden className="size-3" style={{ color: '#14a800' }} />
          <ArrowUpRight className="size-3.5" />
        </>
      )}
    </a>
  );
}

function SectionLabel({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <Reveal>
      <div className="flex items-center justify-between">
        <h2 className="text-muted-foreground text-[13px]">{children}</h2>
        {aside}
      </div>
    </Reveal>
  );
}

function OrgLogo({ logo, mark, org }: { logo?: string; mark: string; org: string }) {
  return (
    <span className="bg-card relative flex size-[30px] shrink-0 items-center justify-center overflow-hidden rounded-lg border">
      {logo ? (
        <Image src={logo} alt={`${org} logo`} fill sizes="30px" className="object-cover" />
      ) : (
        <span className="font-mono text-[9px] font-semibold tracking-tight">{mark}</span>
      )}
    </span>
  );
}

export default function Home() {
  return (
    <main className="flex flex-col gap-16">
      <section id="home">
        <div className="intro-reveal flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="relative block size-16 shrink-0 overflow-hidden rounded-[18px] border">
              <Image
                src="/ascii.webp"
                alt="Natanim Kemal"
                fill
                priority
                sizes="64px"
                className="object-cover"
              />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-lg leading-tight font-medium tracking-[-0.02em]">
                Natanim Kemal
              </h1>
              <p className="text-muted-foreground mt-1 text-lg leading-tight font-medium tracking-[-0.02em]">
                Backend &amp; security engineer
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>

        <div
          className="intro-reveal text-muted-foreground mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]"
          style={{ animationDelay: '80ms' }}
        >
          <span className="text-foreground inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="avail-ring bg-signal absolute inset-0 rounded-full" />
              <span className="bg-signal relative size-2 rounded-full" />
            </span>
            Available for work
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden className="size-3.5" />
            {profile.location}
          </span>
          <LocalTime />
        </div>

        <div
          className="intro-reveal mt-5 flex items-center gap-2"
          style={{ animationDelay: '160ms' }}
        >
          <ContactButton className="decoration-border hover:decoration-foreground text-[13px] font-medium underline underline-offset-4 transition-colors">
            Work with me
          </ContactButton>
          <span className="bg-border h-3.5 w-px" />
          <div className="flex items-center gap-0.5">
            <SocialLink href={profile.github} label="GitHub">
              <FaGithub aria-hidden className="size-3.5" />
            </SocialLink>
            <SocialLink href={profile.linkedin} label="LinkedIn">
              <FaLinkedinIn aria-hidden className="size-3.5" />
            </SocialLink>
            <SocialLink href={profile.x} label="X">
              <FaXTwitter aria-hidden className="size-3.5" />
            </SocialLink>
            <SocialLink href={profile.telegram} label="Telegram">
              <FaTelegram aria-hidden className="size-3.5" />
            </SocialLink>
          </div>
        </div>

        <p
          className="intro-reveal text-muted-foreground mt-8 text-[15px] leading-[1.65] text-pretty"
          style={{ animationDelay: '240ms' }}
        >
          I build the systems products run on:{' '}
          <span className="text-foreground font-medium">APIs, data, and defenses</span>, then ship
          the interface that makes them feel simple.
        </p>

        <div
          className="intro-reveal mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px]"
          style={{ animationDelay: '320ms' }}
        >
          <a href="#projects" className={inlineLink}>
            See the work.
          </a>
          <ContactButton className={inlineLink}>Let&apos;s talk.</ContactButton>
        </div>
      </section>

      <section id="about" className="flex flex-col gap-4">
        <SectionLabel>About</SectionLabel>
        <div className="text-muted-foreground space-y-4 text-[15px] leading-[1.65] text-pretty">
          <p>
            I&apos;m a software engineer based in Addis Ababa, Ethiopia. BSc in software engineering
            from{' '}
            <a
              href={education.url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              Addis Ababa University
            </a>
            , cybersecurity major. I&apos;ve been shipping production software the whole way:
            backend at AAU and{' '}
            <a
              href={experience[2].url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              RELEX Solutions
            </a>
            , security operations at{' '}
            <a
              href={experience[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              INSA
            </a>
            , frontend at RDX.
          </p>
          <p>
            My sweet spot is where those meet:{' '}
            <span className="text-foreground font-medium">
              backend systems, application security, and product engineering.
            </span>{' '}
            I care about clean data models, boring reliability, and interfaces people don&apos;t
            have to think about.
          </p>
        </div>
        <Reveal delay={0.06}>
          <Link
            href="/blog"
            className="group hover:bg-muted/60 flex items-center justify-between gap-4 rounded-xl border px-4 py-3 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-muted-foreground text-[12px] tracking-wide uppercase">Blog</div>
              <div className="mt-1 flex items-center gap-2 text-[15px] font-medium">
                <PenLine aria-hidden className="size-4 shrink-0" />
                Sometimes I write
              </div>
              <p className="text-muted-foreground mt-1 line-clamp-2 text-[13px] leading-relaxed">
                Posts on whatever I&apos;m into at the moment: engineering, security, tools, or
                ideas I want to get out of my head.
              </p>
            </div>
            <ArrowUpRight
              aria-hidden
              className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-colors"
            />
          </Link>
        </Reveal>
      </section>

      <section id="work" className="flex flex-col gap-4">
        <SectionLabel>Experience</SectionLabel>
        <div className="flex flex-col">
          {experience.map((job, index) => (
            <Reveal key={job.org} delay={index * 0.04}>
              <div className={`${row} grid grid-cols-[30px_minmax(0,1fr)_auto] gap-x-3`}>
                <OrgLogo logo={job.logo} mark={job.mark} org={job.org} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[15px] leading-none font-medium">
                    {job.url ? (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex min-w-0 items-center gap-1.5"
                      >
                        <span className="truncate" title={job.org}>
                          {job.org}
                        </span>
                        <ArrowUpRight className="text-muted-foreground size-3 shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
                      </a>
                    ) : (
                      <span className="truncate" title={job.org}>
                        {job.org}
                      </span>
                    )}
                  </div>
                  <div className="text-muted-foreground mt-1 text-[13px]">
                    {job.role} · {job.location}
                  </div>
                  <ExperienceSummary summary={job.summary} details={job.details} />
                </div>
                <time
                  className="text-muted-foreground col-start-3 row-start-1 shrink-0 pt-0.5 text-[13px] tabular-nums"
                  title={job.period}
                >
                  <span className="hidden min-[420px]:inline">{job.period}</span>
                  <span className="min-[420px]:hidden">
                    {job.period.replace(/\b\d{4}\b/g, (year) => `'${year.slice(2)}`)}
                  </span>
                </time>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="education" className="flex flex-col gap-4">
        <SectionLabel>Education</SectionLabel>
        <Reveal delay={0.03}>
          <div className="flex gap-3">
            <OrgLogo logo={education.logo} mark="AAU" org={education.org} />
            <div className="min-w-0">
              <a
                href={education.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 text-[15px] leading-none font-medium"
              >
                {education.org}
                <ArrowUpRight className="text-muted-foreground size-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100" />
              </a>
              <div className="text-muted-foreground mt-1.5 text-[13px]">{education.degree}</div>
              <div className="mt-0.5 text-[13px] text-blue-700 dark:text-blue-300">
                {education.detail}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="flex gap-2 sm:pl-[42px]">
            {education.honors.map((honor, index) => {
              const cls =
                'inline-flex min-w-0 flex-1 items-center gap-1.5 rounded-lg border bg-card px-2.5 py-1 text-[12px] font-medium';
              const icon =
                index === 0 ? (
                  <Award className="size-3.5 shrink-0" />
                ) : (
                  <Trophy className="size-3.5 shrink-0" />
                );
              if (!honor.url) {
                return (
                  <span key={honor.label} className={cls}>
                    {icon}
                    <span className="truncate" title={honor.label}>
                      {honor.label}
                    </span>
                  </span>
                );
              }
              return (
                <span key={honor.label} className="group relative flex min-w-0 flex-1">
                  <a
                    href={honor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cls} hover:bg-muted transition-colors`}
                  >
                    {icon}
                    <span className="truncate" title={honor.label}>
                      {honor.label}
                    </span>
                  </a>
                  <span
                    aria-hidden
                    className="bg-background pointer-events-none absolute bottom-full left-1/2 z-[60] mb-2 w-[152px] -translate-x-1/2 translate-y-1 overflow-hidden rounded-xl border opacity-0 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transition-all delay-0 duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-100"
                  >
                    <Image
                      src="/google-security-badge.webp"
                      alt="Google Security Certified badge on Credly"
                      width={150}
                      height={150}
                      loading="lazy"
                      className="block shrink-0"
                      style={{ width: 150, height: 150 }}
                    />
                  </span>
                </span>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section id="skills" className="flex flex-col gap-4">
        <SectionLabel>Stack</SectionLabel>
        <Reveal>
          <div className="flex flex-col">
            {skillGroups.map((group) =>
              group.items.map((item) => {
                const Icon = skillIcons[item];
                const image = skillImages[item];
                return (
                  <div
                    key={`${group.label}-${item}`}
                    className="hover:bg-muted flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-[15px] transition-colors"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {image ? (
                        <Image
                          src={image}
                          alt=""
                          width={14}
                          height={14}
                          className="size-3.5 shrink-0 object-contain"
                        />
                      ) : Icon ? (
                        <Icon
                          aria-hidden
                          className="size-3.5 shrink-0"
                          style={{ color: skillColors[item] || 'currentColor' }}
                        />
                      ) : (
                        <span className="bg-muted-foreground/50 size-1.5 shrink-0 rounded-full" />
                      )}
                      <span className="truncate">{item}</span>
                    </span>
                    <span className="text-muted-foreground shrink-0 text-[13px]">
                      {group.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </Reveal>
      </section>

      <section id="projects">
        <ProjectGrid projects={projects} />
      </section>

      <section id="open-source" className="flex flex-col gap-4">
        <SectionLabel>Open source</SectionLabel>
        <Reveal delay={0.03}>
          <div className="flex flex-col">
            {openSource.map((repo) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group hover:bg-muted/60 -mx-2 flex items-start justify-between gap-4 rounded-lg px-2 py-3 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-mono text-[14px] font-medium">
                    {repo.name}
                    <ArrowUpRight className="text-muted-foreground size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                  <p className="text-muted-foreground mt-1 text-[13px] leading-relaxed">
                    {repo.description}
                  </p>
                </div>
                <div className="text-muted-foreground flex shrink-0 items-center gap-2 text-[12px]">
                  {repo.stars > 0 && (
                    <span className="flex items-center gap-1 tabular-nums">
                      <Star className="size-3" />
                      {repo.stars}
                    </span>
                  )}
                  <span className="rounded-md border px-1.5 py-0.5">{repo.language}</span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="contact" className="flex flex-col gap-8">
        <Reveal>
          <div className="flex flex-col gap-3">
            <h2 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">
              Let&apos;s build something
            </h2>
            <p className="text-muted-foreground text-[15px] leading-[1.65] text-balance">
              I&apos;m open to backend, security, and product engineering roles and to select
              freelance works. If your team cares about the systems under the surface, my inbox is
              open.
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <ContactButton className={primaryButton}>
                <Mail className="size-3.5" />
                {profile.email}
              </ContactButton>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <FaLinkedinIn aria-hidden className="size-3" />
                LinkedIn
              </a>
              <UpworkLink className={secondaryButton} />
            </div>
            <div className="text-muted-foreground mt-1 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="hover:text-foreground transition-colors"
              >
                <FaGithub aria-hidden className="size-4" />
              </a>
              <a
                href={profile.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                title="X"
                className="hover:text-foreground transition-colors"
              >
                <FaXTwitter aria-hidden className="size-4" />
              </a>
              <a
                href={profile.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                title="Telegram"
                className="hover:text-foreground transition-colors"
              >
                <FaTelegram aria-hidden className="size-4" />
              </a>
              <a
                href={profile.upwork}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork"
                title="Upwork"
                className="hover:text-foreground transition-colors"
              >
                <SiUpwork aria-hidden className="size-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                title="Email"
                className="hover:text-foreground transition-colors"
              >
                <Mail aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <footer className="text-muted-foreground flex items-center justify-between gap-4 border-t pt-4 text-[12px]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} Natanim Kemal</span>
            <LocalTime />
          </div>
          <a
            href="#home"
            className="hover:bg-muted hover:text-foreground flex h-8 items-center gap-1.5 rounded-full border px-3 transition-colors"
          >
            Back to top
            <ArrowUpRight aria-hidden className="size-3" />
          </a>
        </footer>
      </section>
    </main>
  );
}

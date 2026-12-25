import Image from 'next/image';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Award, Mail, MapPin, Star, Trophy } from 'lucide-react';
import { SiUpwork } from 'react-icons/si';
import { FaGithub, FaLinkedinIn, FaTelegram, FaXTwitter } from 'react-icons/fa6';
import LocalTime from '@/components/portfolio/LocalTime';
import BuildIcon from '@/components/portfolio/BuildIcon';
import ContactButton from '@/components/portfolio/ContactButton';
import ExperienceSummary from '@/components/portfolio/ExperienceSummary';
import ProjectGrid from '@/components/portfolio/ProjectGrid';
import Reveal from '@/components/portfolio/Reveal';
import Stats from '@/components/portfolio/Stats';
import { SectionIcon, type SectionName } from '@/components/portfolio/SectionIcon';
import SoundToggle from '@/components/portfolio/SoundToggle';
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

function UpworkLink({ className }: { className: string }) {
  return (
    <a
      href={profile.upwork}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hire me on Upwork"
      className={className}
    >
      <span className="@max-[8rem]:hidden">Hire me on</span>
      <SiUpwork aria-hidden className="size-3.5" style={{ color: '#14a800' }} />
      <ArrowUpRight className="size-3.5 @max-[4rem]:hidden" />
    </a>
  );
}

const tones = {
  blue: 'text-[#0a63ff] dark:text-[#4d8dff]',
  red: 'text-[#c92a2a] dark:text-[#f26d6d]',
  amber: 'text-[#9a6700] dark:text-[#e0a400]',
} as const;

function SectionLabel({
  children,
  name,
  aside,
  tone = 'blue',
}: {
  children: ReactNode;
  name: SectionName;
  aside?: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <Reveal>
      <div className="flex items-center justify-between">
        <h2 className={`flex flex-col items-start gap-1 text-[13px] ${tones[tone]}`}>
          <SectionIcon name={name} className="size-6" />
          {children}
        </h2>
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
      <section id="home" className="relative">
        <div className="intro-reveal text-muted-foreground absolute inset-x-0 -top-12 flex items-center justify-center gap-3 text-[11px] whitespace-nowrap">
          <Stats />
        </div>
        <div className="intro-reveal flex flex-wrap items-center gap-x-1 gap-y-2">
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
          <svg
            aria-hidden
            viewBox="0 0 44 28"
            className="doodle size-8 shrink-0 -rotate-3 overflow-visible text-[#c92a2a] sm:size-10"
          >
            <path
              pathLength="1"
              d="M40,20 C30,25 16,23 9,14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              pathLength="1"
              d="M9,14 l5,-1.5 M9,14 l1.5,5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="doodle-note font-hand -rotate-3 text-[17px] leading-none text-[#c92a2a] sm:text-[19px]">
            hey, that&apos;s me!
          </span>
          <div className="ml-auto flex items-center gap-1">
            <Link
              href="/blog"
              className="decoration-border hover:decoration-foreground text-muted-foreground hover:text-foreground text-[13px] underline underline-offset-4 transition-colors"
            >
              Blog
            </Link>
            <SoundToggle />
            <ThemeToggle />
          </div>
        </div>

        <div className="intro-reveal mt-6" style={{ animationDelay: '80ms' }}>
          <h1 className="flex items-center gap-1.5 text-lg leading-tight font-medium tracking-[-0.02em]">
            Natanim Kemal
            <svg
              role="img"
              aria-label="Verified"
              viewBox="0 0 24 24"
              fill="none"
              className="size-4 shrink-0"
            >
              <path
                d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
                fill="#1d9bf0"
                stroke="#1d9bf0"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <path
                d="m8.6 12.2 2.4 2.4 4.5-4.8"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h1>
          <p className="text-muted-foreground mt-0.5 text-lg leading-tight font-normal tracking-[-0.02em]">
            Backend &amp; security engineer
          </p>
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

        <div
          className="intro-reveal text-muted-foreground mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]"
          style={{ animationDelay: '200ms' }}
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden className="size-3.5" />
            {profile.location}
            <svg aria-hidden viewBox="0 0 18 12" className="h-3 w-[18px] shrink-0 rounded-[2px]">
              <rect width="18" height="4" fill="#078930" />
              <rect y="4" width="18" height="4" fill="#FCDD09" />
              <rect y="8" width="18" height="4" fill="#DA121A" />
              <circle cx="9" cy="6" r="3" fill="#0A63FF" />
              <path
                d="M9 4.2 9.53 5.85 11.27 5.85 9.87 6.87 10.4 8.52 9 7.5 7.6 8.52 8.13 6.87 6.73 5.85 8.47 5.85Z"
                fill="#FCDD09"
              />
            </svg>
          </span>
          <LocalTime />
        </div>

        <p
          className="intro-reveal text-muted-foreground mt-8 text-[15px] leading-[1.65] text-pretty"
          style={{ animationDelay: '240ms' }}
        >
          I build the systems products run on:{' '}
          <span className="text-foreground font-medium">
            APIs, data, and{' '}
            <span className="relative inline-block">
              defenses
              <svg
                aria-hidden
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="doodle text-brand pointer-events-none absolute -top-1 -left-2.5 h-[calc(100%+8px)] w-[calc(100%+20px)] overflow-visible"
              >
                <path
                  pathLength="1"
                  d="M9,20 C12,8 44,4 72,7 C92,9 97,18 90,27 C80,37 36,38 16,32 C6,29 4,20 13,13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </span>
          , then ship the interface that makes them feel simple.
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
        <SectionLabel name="about" tone="blue">About</SectionLabel>
        <div className="text-muted-foreground space-y-4 text-[15px] leading-[1.65] text-pretty">
          <p>
            I&apos;m a software engineer based in Addis Ababa, Ethiopia. BSc in software engineering
            from{' '}
            <a
              href={education.url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
              style={{ color: '#0a63ff', textDecorationColor: '#0a63ff' }}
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
              style={{ color: '#c92a2a', textDecorationColor: '#c92a2a' }}
            >
              RELEX Solutions
            </a>
            , security operations at{' '}
            <a
              href={experience[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
              style={{ color: '#9a6700', textDecorationColor: '#9a6700' }}
            >
              INSA
            </a>
            , frontend at{' '}
            <span
              className="font-medium underline underline-offset-4"
              style={{ color: '#0a63ff', textDecorationColor: '#0a63ff' }}
            >
              RDX
            </span>
            .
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
      </section>

      <section id="work" className="flex flex-col gap-4">
        <SectionLabel name="experience" tone="red">Experience</SectionLabel>
        <div className="flex flex-col">
          {experience.map((job, index) => (
            <Reveal key={job.org} delay={index * 0.04}>
              <div className="grid grid-cols-[30px_minmax(0,1fr)_auto] gap-x-3 py-3">
                <OrgLogo logo={job.logo} mark={job.mark} org={job.org} />
                <div className="flex min-w-0 items-baseline gap-x-2 whitespace-nowrap">
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 shrink-0 truncate text-[15px] font-medium tracking-[-0.01em]"
                      title={job.org}
                    >
                      {job.short ?? job.org}
                    </a>
                  ) : (
                    <span
                      className="min-w-0 shrink-0 truncate text-[15px] font-medium tracking-[-0.01em]"
                      title={job.org}
                    >
                      {job.short ?? job.org}
                    </span>
                  )}
                  <span className="text-muted-foreground min-w-0 truncate text-[13px]">
                    <span className="hidden min-[480px]:inline">{job.role}</span>
                    <span className="min-[480px]:hidden">{job.shortRole ?? job.role}</span>
                  </span>
                </div>
                <time
                  className="text-muted-foreground shrink-0 text-[13px] whitespace-nowrap tabular-nums"
                  title={job.period}
                >
                  <span className="hidden min-[420px]:inline">{job.period}</span>
                  <span className="min-[420px]:hidden">
                    {job.period.replace(/\b\d{4}\b/g, (year) => `'${year.slice(2)}`)}
                  </span>
                </time>
                <div className="col-span-2 col-start-2">
                  <ExperienceSummary summary={job.summary} details={job.details} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="education" className="flex flex-col gap-4">
        <SectionLabel name="education" tone="amber">Education</SectionLabel>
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
          <div className="flex flex-wrap gap-1.5 sm:pl-[42px]">
            {education.honors.map((honor, index) => {
              const cls =
                'inline-flex min-w-0 items-center gap-1 rounded-md border bg-card px-2 py-0.5 text-[11px] font-medium';
              const icon =
                index === 0 ? (
                  <Award className="size-3 shrink-0" />
                ) : (
                  <Trophy className="size-3 shrink-0" />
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
                <span key={honor.label} className="group relative flex min-w-0">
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
        <SectionLabel name="stack" tone="blue">Stack</SectionLabel>
        <Reveal>
          <table className="border-border w-full table-fixed border-collapse border-t border-r border-b text-left">
            <tbody>
              {skillGroups.map((group) => {
                const rows = Math.ceil(group.items.length / 3);
                return Array.from({ length: rows }, (_, r) => {
                  const slice = group.items.slice(r * 3, r * 3 + 3);
                  return (
                    <tr key={`${group.label}-${r}`} className={`border-border${r === 0 ? ' border-t' : ''}`}>
                      {r === 0 && (
                        <th
                          rowSpan={rows}
                          scope="rowgroup"
                          className="text-muted-foreground border-border w-1/5 border-r px-1 py-1.5 align-top text-[11px] font-normal whitespace-nowrap sm:px-2.5 sm:text-[12px]"
                        >
                          {group.label}
                        </th>
                      )}
                      {slice.map((item) => {
                        const Icon = skillIcons[item];
                        const image = skillImages[item];
                        return (
                          <td
                            key={item}
                            className="px-0.5 py-1.5 text-[12px] whitespace-nowrap sm:px-2.5 sm:text-[13px]"
                          >
                            <span className="flex min-w-0 items-center justify-center gap-0.5 sm:gap-1.5">
                              {image ? (
                                <Image
                                  src={image}
                                  alt=""
                                  width={10}
                                  height={10}
                                  className="size-2.5 shrink-0 object-contain"
                                />
                              ) : Icon ? (
                                <Icon
                                  aria-hidden
                                  className="size-2.5 shrink-0"
                                  style={{ color: skillColors[item] || 'currentColor' }}
                                />
                              ) : (
                                <span className="bg-muted-foreground/50 size-1 shrink-0 rounded-full" />
                              )}
                              <span className="truncate">{item}</span>
                            </span>
                          </td>
                        );
                      })}
                      {Array.from({ length: 3 - slice.length }, (_, i) => (
                        <td key={`empty-${i}`} />
                      ))}
                    </tr>
                  );
                });
              })}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section id="projects">
        <ProjectGrid projects={projects} />
      </section>

      <section id="open-source" className="flex flex-col gap-4">
        <SectionLabel name="open-source" tone="amber">Open source</SectionLabel>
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
                      <Star className="size-3 fill-[#9a6700] text-[#9a6700]" />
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
          <div className="@container flex flex-col gap-3">
            <BuildIcon className="h-auto w-[34px] -mb-1" />
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">
                Let&apos;s build something
              </h2>
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  title="X"
                  className="text-black transition-opacity hover:opacity-70 dark:text-white"
                >
                  <FaXTwitter aria-hidden className="size-3.5 sm:size-4" />
                </a>
                <a
                  href={profile.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  title="Telegram"
                  className="text-[#2AABEE] transition-opacity hover:opacity-70"
                >
                  <FaTelegram aria-hidden className="size-3.5 sm:size-4" />
                </a>
                <a
                  href={profile.upwork}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork"
                  title="Upwork"
                  className="text-[#14a800] transition-opacity hover:opacity-70"
                >
                  <SiUpwork aria-hidden className="size-3.5 sm:size-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  title="Email"
                  className="text-[#EA4335] transition-opacity hover:opacity-70"
                >
                  <Mail aria-hidden className="size-3.5 sm:size-4" />
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="text-[#181717] transition-opacity hover:opacity-70 dark:text-white"
                >
                  <FaGithub aria-hidden className="size-3.5 sm:size-4" />
                </a>
              </div>
            </div>
            <p className="text-muted-foreground w-full text-[15px] leading-[1.65]">
              I&apos;m open to backend, security, and product engineering roles and to select
              freelance works. If your team cares about the systems under the surface, my inbox is
              open.
            </p>
            <div className="mt-1 flex flex-col items-center gap-2 @min-[26rem]:flex-row">
              <div className="flex w-full gap-2 @min-[26rem]:contents">
                <a
                  href={`mailto:${profile.email}`}
                  className={`${primaryButton} min-w-0 flex-1 justify-center @min-[26rem]:flex-initial`}
                >
                  <Mail className="size-3.5 shrink-0" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${secondaryButton} min-w-0 flex-1 justify-center @min-[26rem]:flex-initial`}
                >
                  <FaLinkedinIn aria-hidden className="size-3 shrink-0" />
                  LinkedIn
                </a>
              </div>
              <UpworkLink
                className={`${secondaryButton} @min-[26rem]:@container @min-[26rem]:min-w-0 @min-[26rem]:flex-1 @min-[26rem]:justify-center`}
              />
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
            className="hover:bg-muted hover:text-foreground flex h-9 items-center gap-1.5 rounded-full border px-3.5 transition-colors"
          >
            Back to top
            <ArrowUp aria-hidden className="size-3" />
          </a>
        </footer>
      </section>
    </main>
  );
}

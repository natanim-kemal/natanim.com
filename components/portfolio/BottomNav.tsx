'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { BriefcaseBusiness, FolderGit2, Home, Notebook } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FaTelegramPlane } from 'react-icons/fa';
import { profile } from '@/lib/portfolio';
import Tip from '@/components/portfolio/Tip';

const button =
  'group relative flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';
const icon = 'size-4';

function NavLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith('http') || href.startsWith('mailto');
  if (external) {
    return (
      <a
        href={href}
        aria-label={label}
        className={button}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <Tip label={label} />
      </a>
    );
  }
  return (
    <Link href={href} aria-label={label} className={button}>
      {children}
      <Tip label={label} />
    </Link>
  );
}

export default function BottomNav() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3">
      <nav
        aria-label="Primary"
        className="bg-card/90 pointer-events-auto flex h-11 items-center gap-0.5 rounded-full border p-1.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl"
      >
        <NavLink href="/#home" label="Home">
          <Home className={`${icon} text-[#0a63ff]`} />
        </NavLink>
        <NavLink href="/#work" label="Experience">
          <BriefcaseBusiness className={`${icon} text-[#9a6700]`} />
        </NavLink>
        <NavLink href="/#projects" label="Projects">
          <FolderGit2 className={`${icon} text-[#c92a2a]`} />
        </NavLink>
        <NavLink href="/blog" label="Blog">
          <Notebook className={`${icon} text-[#30a46c]`} />
        </NavLink>
        <span className="bg-border mx-1 h-5 w-px shrink-0" />
        <NavLink href={profile.github} label="GitHub">
          <FaGithub className={`${icon} text-[#181717] dark:text-white`} />
        </NavLink>
        <NavLink href={profile.linkedin} label="LinkedIn">
          <FaLinkedinIn className={`${icon} text-[#0A66C2]`} />
        </NavLink>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('natanim:contact'))}
          aria-label="Telegram"
          className={button}
        >
          <FaTelegramPlane className={`${icon} text-[#2AABEE]`} />
          <Tip label="Telegram" />
        </button>
      </nav>
    </div>
  );
}

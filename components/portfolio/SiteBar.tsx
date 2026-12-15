import Link from 'next/link';
import LocalTime from '@/components/portfolio/LocalTime';
import SkinToggle from '@/components/portfolio/SkinToggle';
import SoundToggle from '@/components/portfolio/SoundToggle';
import ThemeToggle from '@/components/portfolio/ThemeToggle';

export default function SiteBar() {
  return (
    <div className="mb-3 flex h-9 items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <SkinToggle />
        <Link
          href="/blog"
          className="decoration-border hover:decoration-foreground text-muted-foreground hover:text-foreground text-[13px] underline underline-offset-4 transition-colors"
        >
          Blog
        </Link>
      </div>
      <div className="text-muted-foreground flex items-center gap-1.5 text-[11px]">
        <LocalTime />
        <SoundToggle />
        <ThemeToggle />
      </div>
    </div>
  );
}

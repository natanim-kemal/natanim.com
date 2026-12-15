import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-3 text-center">
      <p className="text-muted-foreground font-mono text-[12px] tracking-widest uppercase">404</p>
      <h1 className="text-xl font-medium tracking-tight sm:text-2xl">This page isn&apos;t here.</h1>
      <p className="text-muted-foreground max-w-sm text-[15px] leading-relaxed text-balance">
        The link may be old, but the work is still down the hall.
      </p>
      <Link
        href="/"
        className="bg-primary text-primary-foreground mt-2 inline-flex h-8 items-center rounded-full px-3 text-[13px] font-medium transition-opacity hover:opacity-90"
      >
        Back home
      </Link>
    </main>
  );
}

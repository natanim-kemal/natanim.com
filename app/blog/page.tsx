import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Reveal from '@/components/portfolio/Reveal';
import { BlogDecor } from '@/components/portfolio/BlogDecor';
import { getPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    "Posts on whatever I'm into at the moment: engineering, security, tools, or ideas I want to get out of my head.",
  openGraph: {
    type: 'website',
    url: '/blog',
    title: 'Blog | Natanim Kemal',
    description:
      "Posts on whatever I'm into at the moment: engineering, security, tools, or ideas I want to get out of my head.",
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | Natanim Kemal',
    description:
      "Posts on whatever I'm into at the moment: engineering, security, tools, or ideas I want to get out of my head.",
  },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main id="blog" className="flex flex-col gap-4">
      <Reveal>
        <div className="flex items-baseline justify-between gap-3">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-medium tracking-[-0.02em]">Blog</h1>
            <div aria-hidden className="text-muted-foreground flex items-end gap-1">
              <BlogDecor name="pencil" className="size-6" />
              <BlogDecor name="notebook" className="size-6" />
              <BlogDecor name="mug" className="size-6" />
            </div>
          </div>
          <span className="text-muted-foreground text-[13px]">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'}
          </span>
        </div>
        <p className="text-muted-foreground mt-2 text-[15px] leading-[1.65]">
          Posts on whatever I&apos;m into at the moment: engineering, security, tools, or ideas I
          want to get out of my head.
        </p>
      </Reveal>

      <div className="mt-2 flex flex-col">
        {posts.map((post, index) => (
          <Reveal key={post.slug} delay={index * 0.05}>
            <Link
              href={`/blog/${post.slug}`}
              className="group hover:bg-muted/60 focus-visible:ring-ring -mx-2 flex items-start gap-3 rounded-lg px-2 py-3 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span
                className={`mt-0.5 font-mono text-[12px] tabular-nums ${['text-[#0a63ff]', 'text-[#c92a2a]', 'text-[#9a6700]'][index % 3]}`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[15px] leading-snug font-medium">
                  {post.title}
                  <ChevronRight
                    aria-hidden
                    className="text-brand size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </span>
                <span className="text-muted-foreground mt-0.5 block text-[12px]">{post.date}</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}

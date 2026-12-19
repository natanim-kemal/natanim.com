import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Caveat, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import BottomNav from '@/components/portfolio/BottomNav';
import ContactModal from '@/components/portfolio/ContactModal';
import InterfaceSound from '@/components/portfolio/InterfaceSound';
import ScrollToTop from '@/components/portfolio/ScrollToTop';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

const caveat = Caveat({
  variable: '--font-caveat',
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://natanim.com'),
  title: {
    default: 'Natanim Kemal | Backend, Security & Product Engineer',
    template: '%s | Natanim Kemal',
  },
  description:
    'Backend developer and cybersecurity-focused software engineer in Addis Ababa. I build APIs, data systems, and secure products, from WAF tooling to consumer apps.',
  keywords: [
    'Natanim Kemal',
    'Backend Developer',
    'Cybersecurity Engineer',
    'Software Engineer',
    'Addis Ababa',
    'Ethiopia',
    'Flutter',
    'NestJS',
    'PostgreSQL',
    'ModSecurity',
    'OWASP CRS',
    'Portfolio',
  ],
  authors: [{ name: 'Natanim Kemal', url: 'https://github.com/natanim-kemal' }],
  creator: 'Natanim Kemal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Natanim Kemal',
    title: 'Natanim Kemal | Backend, Security & Product Engineer',
    description:
      'I build the systems products run on: APIs, data, and defenses, then ship the interface that makes them feel simple.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Natanim Kemal' }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@straydeg',
    title: 'Natanim Kemal | Backend, Security & Product Engineer',
    description:
      'I build the systems products run on: APIs, data, and defenses, then ship the interface that makes them feel simple.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} bg-background min-h-screen font-sans antialiased`}
      >
        <div className="mx-auto w-full max-w-[520px] px-5 pt-16 pb-28">{children}</div>
        <BottomNav />
        <ContactModal />
        <InterfaceSound />
        <ScrollToTop />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-mauve-alpha-79.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Fikerte Kiflu — Full-Stack Software Engineer',
  description:
    'Portfolio of Fikerte Kiflu (Fikir). Full-stack software engineer building multi-module enterprise ERP systems, live web apps, and corporate platforms with Next.js, TypeScript, NestJS, Go, and PostgreSQL.',
  keywords: [
    'Fikerte Kiflu',
    'Fikir',
    'Full-Stack Developer',
    'Software Engineer',
    'Enterprise ERP',
    'Next.js',
    'TypeScript',
    'React',
    'NestJS',
    'Go',
    'Node.js',
    'PostgreSQL',
    'Portfolio',
  ],
  authors: [{ name: 'Fikerte Kiflu', url: SITE_URL }],
  creator: 'Fikerte Kiflu',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Fikerte Kiflu — Full-Stack Software Engineer',
    description:
      'Enterprise ERP systems, live web applications, and corporate platforms built with Next.js, TypeScript, NestJS, Go & PostgreSQL.',
    siteName: 'Fikerte Kiflu Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fikerte Kiflu — Full-Stack Software Engineer',
    description:
      'Enterprise ERP systems, live web apps & scalable backends with Next.js, TypeScript, NestJS & Go.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

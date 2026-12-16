import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fikerte Kiflu — Full-Stack Software Engineer',
  description:
    'Personal portfolio of Fikerte Kiflu (Fikir). Full-stack software engineer crafting production SaaS platforms, fintech escrow systems, and scalable web architectures.',
  keywords: [
    'Fikerte Kiflu',
    'Fikir',
    'Full-Stack Developer',
    'Software Engineer',
    'Next.js',
    'TypeScript',
    'React',
    'Go',
    'Node.js',
    'PostgreSQL',
    'Portfolio',
  ],
  authors: [{ name: 'Fikerte Kiflu', url: 'https://github.com/fikertekiflu' }],
  creator: 'Fikerte Kiflu',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://github.com/fikertekiflu',
    title: 'Fikerte Kiflu — Full-Stack Software Engineer',
    description:
      'Production SaaS platforms, fintech escrow workflows, and high-concurrency systems by Fikerte Kiflu.',
    siteName: 'Fikerte Kiflu Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fikerte Kiflu — Full-Stack Software Engineer',
    description: 'Engineering resilient web systems with Next.js, TypeScript, Go, and Node.js.',
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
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

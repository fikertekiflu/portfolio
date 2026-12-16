import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import AboutPageView from '@/components/AboutPageView';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About — Fikerte Kiflu',
  description:
    'Learn about Fikerte Kiflu (Fikir) — Full-Stack Software Engineer at Matrix Technology, ALX Backend alumna, and builder of corporate websites, SaaS apps, and enterprise systems.',
};

export default function AboutPage() {
  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />
      <AboutPageView />
      <Footer />
    </main>
  );
}


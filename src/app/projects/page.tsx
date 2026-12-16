import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectsDirectory from '@/components/ProjectsDirectory';

export const metadata: Metadata = {
  title: 'Projects — Fikerte Kiflu',
  description:
    'Selected production websites, client web apps, and enterprise backend systems by Fikerte Kiflu.',
};

export default function ProjectsPage() {
  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />
      <div className="pd-page-wrap">
        <ProjectsDirectory />
      </div>
      <Footer />
    </main>
  );
}

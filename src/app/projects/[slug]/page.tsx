import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PROJECTS, getProjectById } from '@/data/portfolioData';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) {
    return { title: 'Project Not Found — Fikerte Kiflu' };
  }
  return {
    title: `${project.title} — Fikerte Kiflu`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />

      <article className="cs-wrap">
        <div className="art-container">
          {/* Top Breadcrumb & Status */}
          <div className="cs-top-bar">
            <Link href="/projects" className="pd-back-link">
              &larr; All Projects
            </Link>
            <div className="cs-top-pills">
              <span className="cs-pill-outline">{project.category}</span>
              <span className="cs-pill-outline">{project.year}</span>
              {project.liveUrl ? (
                <span className="cs-pill-accent">Live on Vercel</span>
              ) : (
                <span className="cs-pill-unhosted">Not Deployed · Source on GitHub</span>
              )}
            </div>
          </div>

          {/* Case Study Header */}
          <header className="cs-header">
            <h1 className="cs-title">{project.title}</h1>
            <p className="cs-subtitle">{project.subtitle}</p>

            {/* Transparent Deployment Notice for Non-Deployed Projects */}
            {!project.liveUrl && project.deploymentNote && (
              <div className="cs-deploy-banner" role="status">
                <strong>Deployment Status:</strong> {project.deploymentNote}
              </div>
            )}

            <div className="cs-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-btn-primary"
                >
                  Visit Live Website &#8599;
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.liveUrl ? 'cs-btn-secondary' : 'cs-btn-primary'}
              >
                View Source on GitHub &#8599;
              </a>
              {project.backendGithubUrl && (
                <a
                  href={project.backendGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-btn-secondary"
                >
                  Backend Repository &#8599;
                </a>
              )}
            </div>
          </header>

          {/* Bespoke Full-Width Project Showcase Image */}
          <div className="cs-hero-media">
            <img src={project.image} alt={`${project.title} showcase`} />
          </div>

          {/* 2-Column Case Study Breakdown */}
          <div className="cs-body-grid">
            <div className="cs-main-col">
              <section className="cs-block">
                <h2 className="cs-h2">Project Overview</h2>
                <p className="cs-text">{project.description}</p>
              </section>

              <section className="cs-block">
                <h2 className="cs-h2">Key Engineering Highlights</h2>
                <ul className="cs-highlights">
                  {project.highlights.map((item, i) => (
                    <li key={i}>
                      <span className="cs-highlight-num">0{i + 1}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="cs-side-col">
              <div className="cs-spec-card">
                <div className="cs-spec-row">
                  <span className="cs-spec-key">Category</span>
                  <span className="cs-spec-val">{project.category}</span>
                </div>
                <div className="cs-spec-row">
                  <span className="cs-spec-key">Deployment</span>
                  <span className="cs-spec-val">
                    {project.liveUrl
                      ? 'Live Production (Vercel)'
                      : 'Not Deployed — GitHub Source Available'}
                  </span>
                </div>
                <div className="cs-spec-row">
                  <span className="cs-spec-key">Architecture</span>
                  <span className="cs-spec-val">{project.architecture}</span>
                </div>
                <div className="cs-spec-row">
                  <span className="cs-spec-key">Key Highlights</span>
                  <div className="cs-spec-list">
                    {project.metrics.map((m) => (
                      <span key={m} className="cs-metric-tag">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="cs-spec-row">
                  <span className="cs-spec-key">Tech Stack</span>
                  <div className="cs-spec-list">
                    {project.tags.map((t) => (
                      <span key={t} className="pd-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project Navigation Strip */}
          <Link href={`/projects/${nextProject.id}`} className="cs-next-card">
            <div>
              <span className="cs-next-label">Next Project</span>
              <h3 className="cs-next-title">{nextProject.title}</h3>
              <p className="cs-next-sub">
                {nextProject.category} · {nextProject.badge}
              </p>
            </div>
            <span className="cs-next-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}

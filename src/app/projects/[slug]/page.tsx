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

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <Navbar />

      <article className="pd-page">
        <div className="art-container">
          {/* Top Navigation & Status */}
          <div className="pd-topbar">
            <Link href="/projects" className="pj-back-link">
              &larr; All Projects
            </Link>
            <div className="cs-top-pills">
              <span className="cs-pill-outline">{project.category}</span>
              <span className="cs-pill-outline">{project.year}</span>
              {project.liveUrl ? (
                <span className="cs-pill-accent">{project.badge}</span>
              ) : (
                <span className="cs-pill-unhosted">Not Deployed · Source on GitHub</span>
              )}
            </div>
          </div>

          {/* Case Study Header */}
          <header className="pd-header">
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-subtitle">{project.subtitle}</p>

            <div className="pd-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj-btn-primary"
                >
                  {project.liveLabel ? `Visit ${project.liveLabel}` : 'Visit Live Website'} &#8599;
                </a>
              )}
              {project.secondaryLiveUrl && (
                <a
                  href={project.secondaryLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj-btn-primary"
                >
                  {project.secondaryLiveLabel
                    ? `Visit ${project.secondaryLiveLabel}`
                    : 'Visit Second Site'}{' '}
                  &#8599;
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={project.liveUrl ? 'pj-btn-outline' : 'pj-btn-primary'}
              >
                View Source on GitHub &#8599;
              </a>
              {project.backendGithubUrl && (
                <a
                  href={project.backendGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pj-btn-outline"
                >
                  Second Repository &#8599;
                </a>
              )}
            </div>

            {!project.liveUrl && project.deploymentNote && (
              <div className="pd-deploy-banner">
                <strong>Deployment Status:</strong> {project.deploymentNote}
              </div>
            )}
          </header>

          {/* Hero Project Showcase Image */}
          <div className="pd-hero-media">
            <img src={project.image} alt={`${project.title} showcase`} />
          </div>

          {/* 2-Column Case Study Body */}
          <div className="pd-body-grid">
            <div className="pd-narrative">
              <section className="pd-block">
                <h2 className="pd-section-label">Overview</h2>
                <p className="pd-paragraph">{project.description}</p>
              </section>

              <section className="pd-block pd-case-grid">
                <div className="pd-case-box">
                  <h2 className="pd-section-label">Core Technical Problem</h2>
                  <p className="pd-case-copy">{project.problem}</p>
                </div>
                <div className="pd-case-box">
                  <h2 className="pd-section-label">State, Concurrency &amp; Data Integrity</h2>
                  <p className="pd-case-copy">{project.solution}</p>
                </div>
              </section>

              <section className="pd-block">
                <h2 className="pd-section-label">Key Engineering Highlights</h2>
                <ol className="pd-highlights">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="pd-highlight-item">
                      <span className="pd-highlight-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            {/* Right Flat Sand Architecture Sidebar */}
            <aside className="pd-sidebar">
              <div className="pd-meta-group">
                <span className="pd-meta-key">Architecture</span>
                <p className="pd-meta-val">{project.architecture}</p>
              </div>

              <div className="pd-meta-group">
                <span className="pd-meta-key">Category</span>
                <p className="pd-meta-val">{project.category}</p>
              </div>

              <div className="pd-meta-group">
                <span className="pd-meta-key">Deployment</span>
                <p className="pd-meta-val">
                  {project.liveUrl
                    ? `Live Online (${project.badge})`
                    : 'Not Deployed — GitHub Source Available'}
                </p>
              </div>

              <div className="pd-meta-group">
                <span className="pd-meta-key">Highlights</span>
                <div className="pd-metrics-list">
                  {project.metrics.map((metric) => (
                    <span key={metric} className="pd-metric-item">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pd-meta-group">
                <span className="pd-meta-key">Technologies</span>
                <div className="pj-card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pj-tag is-surface">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* Next Project Banner */}
          <Link href={`/projects/${nextProject.id}`} className="pd-next-card">
            <div>
              <span className="pd-next-label">Next Project</span>
              <h2 className="pd-next-title">{nextProject.title}</h2>
              <p className="pd-next-sub">
                {nextProject.category} · {nextProject.badge}
              </p>
            </div>
            <span className="pd-next-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      </article>

      <Footer />
    </main>
  );
}

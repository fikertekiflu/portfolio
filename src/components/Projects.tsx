'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PROJECTS, PROJECT_CATEGORIES, ProjectCategory } from '@/data/portfolioData';

const TONES: ('tone-sand' | 'tone-accent' | 'tone-espresso' | 'tone-olive')[] = [
  'tone-espresso',
  'tone-olive',
  'tone-accent',
  'tone-sand',
  'tone-espresso',
  'tone-sand',
];

const HOME_PROJECTS = PROJECTS.filter((p) => p.featured);

export default function Projects() {
  const [activeCat, setActiveCat] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCat === 'All'
      ? HOME_PROJECTS
      : HOME_PROJECTS.filter((project) => project.category === activeCat);

  const countFor = (cat: 'All' | ProjectCategory) =>
    cat === 'All'
      ? HOME_PROJECTS.length
      : HOME_PROJECTS.filter((p) => p.category === cat).length;

  return (
    <section id="portfolio" className="art-section">
      <div className="art-container">
        {/* Top Bar: Category Filters + Right-Aligned Artiflo Heading */}
        <div className="art-portfolio-topbar reveal">
          <div className="art-portfolio-filters">
            <span className="art-portfolio-eyebrow">Selected Works by Category</span>
            <div className="art-cat-pills" role="tablist" aria-label="Filter projects by category">
              {PROJECT_CATEGORIES.map((cat) => {
                const active = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat)}
                    className={`art-cat-pill ${active ? 'is-active' : ''}`}
                  >
                    <span>{cat}</span>
                    <span className="art-cat-count">{countFor(cat)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="art-portfolio-head" style={{ marginBottom: 0 }}>
            <h2 className="art-h2">
              Selected systems
              <br />
              &amp; live client work
            </h2>
          </div>
        </div>

        {/* Exact Artiflo Sticky Stacking Cards */}
        <div className="art-stack-list">
          {filtered.map((project, idx) => {
            const tone =
              project.id === 'rome-restaurant' ? 'tone-olive' : TONES[idx % TONES.length];
            const stickyTop = `${98 + Math.min(idx, 4) * 18}px`;

            return (
              <article
                key={project.id}
                className={`art-stack-card ${tone}`}
                style={{ '--sticky-top': stickyTop } as React.CSSProperties}
              >
                {/* Top Pill Row */}
                <div className="art-stack-tags">
                  <span className="art-stack-pill">{project.category}</span>
                  <span className="art-stack-pill">{project.badge}</span>
                </div>

                {/* Oversized Single-Word Artiflo Title */}
                <h3 className="art-stack-word">{project.keyword}</h3>

                {/* Bottom 2-Column Split */}
                <div className="art-stack-split">
                  <Link href={`/projects/${project.id}`} className="art-stack-visual">
                    <img src={project.image} alt={`${project.title} preview`} />
                  </Link>

                  <div>
                    <h4 className="art-stack-sub">{project.title}</h4>
                    <p className="art-stack-subtitle-line">{project.subtitle}</p>
                    <p className="art-stack-desc">{project.description}</p>

                    {!project.liveUrl && project.deploymentNote && (
                      <p className="art-stack-deploy-note">{project.deploymentNote}</p>
                    )}

                    <div className="art-stack-tech">
                      {project.tags.map((tag) => (
                        <span key={tag} className="art-stack-tech-chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="art-stack-links">
                      <Link href={`/projects/${project.id}`} className="art-stack-btn is-solid">
                        Case Study &rarr;
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="art-stack-btn"
                        >
                          {project.liveLabel ?? 'Live Site'} &#8599;
                        </a>
                      )}
                      {project.secondaryLiveUrl && (
                        <a
                          href={project.secondaryLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="art-stack-btn"
                        >
                          {project.secondaryLiveLabel ?? 'Live Site 2'} &#8599;
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="art-stack-btn"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Projects Archive Banner */}
        <div className="art-portfolio-footer-cta reveal">
          <div>
            <h3 className="art-pf-cta-title">
              Explore all {PROJECTS.length} curated case studies · 40+ projects on GitHub
            </h3>
            <p className="art-pf-cta-sub">
              4 live production websites &amp; web apps, 4 full-stack enterprise systems, and 40+
              projects published on GitHub.
            </p>
          </div>
          <Link href="/projects" className="art-pf-cta-btn">
            <span>View Projects Page</span>
            <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

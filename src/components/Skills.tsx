'use client';

import React from 'react';

const SERVICE_PILLS: { label: string; rot: string; dark?: boolean }[] = [
  { label: 'React & GSAP', rot: '-8deg' },
  { label: 'REST & RBAC Auth', rot: '5deg' },
  { label: 'Next.js & TypeScript', rot: '-14deg', dark: true },
  { label: 'Go Concurrency', rot: '4deg' },
  { label: 'NestJS & Node.js', rot: '-6deg', dark: true },
  { label: 'Redis & Queues', rot: '7deg' },
  { label: 'PostgreSQL & ERP', rot: '-11deg', dark: true },
  { label: 'MongoDB & Express', rot: '3deg' },
  { label: 'Docker & Cloud', rot: '-4deg' },
];

export default function Skills() {
  return (
    <section id="service" className="art-section">
      <div className="art-container">
        <div className="reveal">
          <h2 className="art-h2" style={{ maxWidth: '820px', marginBottom: '48px' }}>
            Full-stack web apps, from database schema to live UI.
          </h2>

          {/* Oversized Terracotta Accent Showcase Card + Differentiated Skill Depth */}
          <div className="art-service-card">
            <div className="art-service-intro">
              <p className="art-service-copy">
                My daily primary stack at Matrix Technology and client builds centers on{' '}
                <strong>Next.js, TypeScript, NestJS, Node.js, and PostgreSQL</strong> — backed by
                ALX systems training in Redis caching, Bull queues, Go concurrency, and cloud
                deployments.
              </p>

              <div className="art-service-legend" aria-label="Skill depth legend">
                <span className="art-legend-item">
                  <span className="art-legend-dot is-primary" aria-hidden="true" />
                  <span>Primary Daily Stack</span>
                </span>
                <span className="art-legend-item">
                  <span className="art-legend-dot is-secondary" aria-hidden="true" />
                  <span>Supporting &amp; Systems Tools</span>
                </span>
              </div>
            </div>

            <div className="art-pill-pile" aria-label="Core engineering capabilities">
              {SERVICE_PILLS.map((item) => (
                <span
                  key={item.label}
                  className={`art-service-pill ${item.dark ? 'is-dark' : ''}`}
                  style={{ '--pill-rot': item.rot } as React.CSSProperties}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

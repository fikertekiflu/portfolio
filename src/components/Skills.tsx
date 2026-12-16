'use client';

import React from 'react';

const SERVICE_PILLS: { label: string; rot: string; dark?: boolean }[] = [
  { label: 'Full-Stack Web', rot: '-8deg' },
  { label: 'Next.js & React', rot: '5deg' },
  { label: 'TypeScript', rot: '-14deg', dark: true },
  { label: 'Go Concurrency', rot: '4deg' },
  { label: 'NestJS & Node.js', rot: '-6deg', dark: true },
  { label: 'Fintech & Escrow', rot: '7deg' },
  { label: 'SaaS Architecture', rot: '-11deg', dark: true },
  { label: 'PostgreSQL & Redis', rot: '3deg' },
  { label: 'Cloud & CI/CD', rot: '-4deg' },
];

export default function Skills() {
  return (
    <section id="service" className="art-section">
      <div className="art-container">
        <div className="reveal">
          <h2 className="art-h2" style={{ maxWidth: '820px', marginBottom: '48px' }}>
            I transform ideas into resilient systems that leave a lasting impact.
          </h2>

          {/* Oversized Terracotta Accent Showcase Card + Tilted Pill Pile */}
          <div className="art-service-card">
            <p className="art-service-copy">
              Every product starts with clear architecture. From type-safe frontend interfaces and
              scalable REST APIs to relational schemas, caching queues, and cloud deployments, I
              cover the full lifecycle end to end.
            </p>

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

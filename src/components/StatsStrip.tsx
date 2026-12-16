'use client';

import React from 'react';

export default function StatsStrip() {
  const stats = [
    {
      index: '01',
      value: 'Matrix Tech',
      label: 'Full-Stack Engineer',
      desc: 'Architecting scalable enterprise web platforms',
    },
    {
      index: '02',
      value: '6+ Shipped',
      label: 'Curated Production Work',
      desc: 'Enterprise ERP, live web apps & Go services',
    },
    {
      index: '03',
      value: '15+ Tools',
      label: 'End-to-End Stack',
      desc: 'Next.js, TypeScript, Go, NestJS, SQL & Redis',
    },
    {
      index: '04',
      value: 'RBAC & SQL',
      label: 'Data & Query Rigor',
      desc: 'Indexed PostgreSQL schemas, Redis caching & Bull queues',
    },
  ];

  return (
    <section style={{ padding: '1rem 0 3.5rem', position: 'relative', zIndex: 2 }}>
      <div className="container">
        <div className="stats-ledger reveal">
          {stats.map((item) => (
            <div key={item.index} className="stats-cell">
              <div
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.72rem',
                  color: 'var(--accent-warm)',
                  fontWeight: 600,
                  marginBottom: '0.65rem',
                }}
              >
                {item.index}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.65rem, 2.5vw, 2.1rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.03em',
                  color: 'var(--ink-primary)',
                  lineHeight: 1.1,
                  marginBottom: '0.45rem',
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  color: 'var(--ink-primary)',
                  marginBottom: '0.2rem',
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--ink-muted)',
                  lineHeight: 1.5,
                }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

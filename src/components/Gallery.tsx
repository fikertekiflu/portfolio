'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discover & Plan',
    copy: 'Clarify the business goal, map user flows, and choose a simple, reliable technical architecture before writing code.',
    meta: 'Scope · Architecture',
  },
  {
    num: '02',
    title: 'Frontend & Motion',
    copy: 'Build fast, responsive Next.js and TypeScript interfaces with crisp visual hierarchy and smooth GSAP interactions.',
    meta: 'Next.js · GSAP · UI',
  },
  {
    num: '03',
    title: 'Backend & Data',
    copy: 'Develop secure APIs, role permissions, and clean PostgreSQL or MongoDB schemas engineered for everyday reliability.',
    meta: 'NestJS · Go · SQL',
  },
  {
    num: '04',
    title: 'Launch & Grow',
    copy: 'Deploy smoothly to production, verify performance on mobile and desktop, and leave clean code teams can build on.',
    meta: 'Deploy · Performance',
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.proc-head-anim', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.proc-step', {
        y: 34,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.proc-grid',
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="art-gallery-section proc-section">
      <div className="art-container">
        <div className="proc-head">
          <span className="proc-eyebrow proc-head-anim">How I Work</span>
          <h2 className="proc-title proc-head-anim">
            From first idea to <em>production.</em>
          </h2>
          <p className="proc-sub proc-head-anim">
            A clear, four-step engineering workflow focused on clean architecture, honest
            communication, and dependable software.
          </p>
        </div>

        {/* 4 Open Editorial Process Columns — Zero Stock Images, Keeps Seamless Terracotta Fade */}
        <div className="proc-grid">
          {PROCESS_STEPS.map((step) => (
            <article key={step.num} className="proc-step">
              <div className="proc-step-top">
                <span className="proc-step-num">{step.num}</span>
                <span className="proc-step-meta">{step.meta}</span>
              </div>
              <h3 className="proc-step-title">{step.title}</h3>
              <p className="proc-step-copy">{step.copy}</p>
            </article>
          ))}
        </div>

        {/* Clean Proof & Archive CTA Blending Into the Terracotta Footer */}
        <div className="proc-bottom">
          <div className="proc-proof-line">
            <span>96+ GitHub Repositories</span>
            <span aria-hidden="true">·</span>
            <span>4 Live Websites &amp; Apps</span>
            <span aria-hidden="true">·</span>
            <span>Full-Stack End-to-End</span>
          </div>

          <Link href="/projects" className="art-gallery-cta">
            Explore All Projects &#8599;
          </Link>
        </div>
      </div>
    </section>
  );
}

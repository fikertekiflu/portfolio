'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES, PERSONAL_INFO } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    title: 'Direct Communication',
    copy: 'Clear scopes, honest status updates, and straightforward technical trade-offs with zero unnecessary jargon.',
  },
  {
    num: '02',
    title: 'End-to-End Ownership',
    copy: 'Comfortable taking a product from PostgreSQL schema and NestJS / Go API design all the way to crisp Next.js UI.',
  },
  {
    num: '03',
    title: 'Built for Real Traffic',
    copy: 'Type-safe TypeScript, fast load performance, responsive detail, and clean codebases that teams can grow with.',
  },
  {
    num: '04',
    title: 'Global Remote Rhythm',
    copy: 'Based in Addis Ababa (EAT) with disciplined async documentation, clean Git workflows, and dependable delivery.',
  },
];

const STORY_CHAPTERS = [
  {
    num: '01',
    label: 'The Craft',
    title: 'Bridging thoughtful design and resilient systems.',
    body: 'I didn’t get into software engineering just to push tickets across a board — I love seeing a complete product come alive in someone’s hands. Whether it is a corporate construction platform like Admas or Zema Construction PLC, a hospitality experience like Habesha Restaurant, or a high-concurrency Go scheduling backend, I treat every layer as part of the craft.',
  },
  {
    num: '02',
    label: 'The Foundation',
    title: 'Deep backend roots, sharpened in production.',
    body: 'My foundation was forged through the intensive ALX Software Engineering backend specialization — diving deep into Linux, C, Python, Redis caching, Bull job queues, and authentication pipelines. Today at Matrix Technology, I bring that systems rigor to Next.js, TypeScript, Node.js, NestJS, and PostgreSQL applications built for real-world scale.',
  },
];

export default function AboutPageView() {
  const pageRef = useRef<HTMLDivElement>(null);
  const reposCountRef = useRef<HTMLSpanElement>(null);
  const liveCountRef = useRef<HTMLSpanElement>(null);
  const [activeStory, setActiveStory] = useState(0);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Masked editorial hero entrance
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      heroTl
        .from('.abp-hero-fade', {
          y: 18,
          opacity: 0,
          duration: 0.58,
          stagger: 0.08,
        })
        .from(
          '.abp-mask-line',
          {
            yPercent: 114,
            duration: 0.92,
            stagger: 0.1,
          },
          '-=0.42'
        )
        .from(
          '.abp-ribbon-item',
          {
            y: 26,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
          },
          '-=0.45'
        );

      // 2. Smooth GSAP numeric roll-up on the Terracotta ribbon
      if (reposCountRef.current) {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: 96,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.abp-ribbon',
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            if (reposCountRef.current) {
              reposCountRef.current.textContent = `${Math.round(counter.val)}+`;
            }
          },
        });
      }

      if (liveCountRef.current) {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: 4,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.abp-ribbon',
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            if (liveCountRef.current) {
              liveCountRef.current.textContent = `0${Math.round(counter.val)}`;
            }
          },
        });
      }

      // 3. Scroll-synced active story indicator
      const blocks = root.querySelectorAll<HTMLElement>('.abp-story-block');
      blocks.forEach((block, idx) => {
        gsap.from(block, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 82%',
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: block,
          start: 'top 56%',
          end: 'bottom 44%',
          onEnter: () => setActiveStory(idx),
          onEnterBack: () => setActiveStory(idx),
        });
      });

      // 4. Staggered reveals for interactive curtain rows
      gsap.from('.abp-curtain-row', {
        y: 26,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.abp-principles-section',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.abp-exp-row', {
        y: 26,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.abp-exp-section',
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="abp-page">
      {/* 1. Masked Editorial Hero */}
      <div className="art-container">
        <header className="abp-hero">
          <div className="abp-hero-top abp-hero-fade">
            <Link href="/" className="gp-back-link">
              &larr; Back to Home
            </Link>
            <span className="abp-status-tag">
              Addis Ababa · Remote Worldwide · Available 2026
            </span>
          </div>

          <div className="abp-hero-split">
            <h1 className="abp-title">
              <span className="gp-mask-wrap">
                <span className="gp-mask-line abp-mask-line">Fikerte Kiflu,</span>
              </span>
              <span className="gp-mask-wrap">
                <span className="gp-mask-line abp-mask-line">
                  <em className="gp-serif-accent">Software Engineer.</em>
                </span>
              </span>
            </h1>

            <p className="abp-lead abp-hero-fade">
              Full-Stack Developer crafting corporate websites, SaaS web apps, and scalable
              enterprise systems — from clean Next.js interfaces to resilient TypeScript, NestJS,
              Go, and PostgreSQL backends.
            </p>
          </div>
        </header>
      </div>

      {/* 2. Full-Bleed Architectural Terracotta Ribbon (Zero Cards, Bold Color Anchor) */}
      <section className="abp-ribbon" aria-label="Key milestones">
        <div className="art-container">
          <div className="abp-ribbon-grid">
            <div className="abp-ribbon-item">
              <span className="abp-ribbon-label">Discipline</span>
              <strong className="abp-ribbon-val">Full-Stack</strong>
              <span className="abp-ribbon-sub">Frontend · Backend · Systems</span>
            </div>

            <div className="abp-ribbon-item">
              <span className="abp-ribbon-label">Open Source</span>
              <strong className="abp-ribbon-val">
                <span ref={reposCountRef}>96+</span>
              </strong>
              <span className="abp-ribbon-sub">Public GitHub Repositories</span>
            </div>

            <div className="abp-ribbon-item">
              <span className="abp-ribbon-label">Production</span>
              <strong className="abp-ribbon-val">
                <span ref={liveCountRef}>04</span>
              </strong>
              <span className="abp-ribbon-sub">Live Websites &amp; Apps</span>
            </div>

            <div className="abp-ribbon-item">
              <span className="abp-ribbon-label">Core Stack</span>
              <strong className="abp-ribbon-val is-serif">Next.js &amp; Go</strong>
              <span className="abp-ribbon-sub">TypeScript · NestJS · PostgreSQL</span>
            </div>
          </div>
        </div>
      </section>

      <div className="art-container">
        {/* 3. Cardless Story Spread with Scroll-Synced Index */}
        <section className="abp-story-section">
          <div className="abp-story-grid">
            <aside className="abp-story-index">
              <span className="abp-kicker">Background</span>
              <div className="abp-chapter-nav">
                {STORY_CHAPTERS.map((ch, idx) => (
                  <div
                    key={ch.num}
                    className={`abp-chapter-indicator ${idx === activeStory ? 'is-active' : ''}`}
                  >
                    <span>{ch.num}</span>
                    <strong>{ch.label}</strong>
                  </div>
                ))}
              </div>
            </aside>

            <div className="abp-story-right">
              {STORY_CHAPTERS.map((ch) => (
                <article key={ch.num} className="abp-story-block">
                  <span className="abp-kicker">
                    {ch.num} · {ch.label}
                  </span>
                  <h2 className="abp-h2">{ch.title}</h2>
                  <p className="abp-p">{ch.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Working Principles — Full-Width Espresso Hover-Curtain Ledger */}
        <section className="abp-principles-section">
          <div className="abp-section-head">
            <span className="abp-kicker">Working Principles</span>
            <h2 className="abp-big-h2">
              How I approach <em>every build.</em>
            </h2>
          </div>

          <div className="abp-curtain-list">
            {PRINCIPLES.map((item) => (
              <div key={item.num} className="abp-curtain-row">
                <span className="abm-band-curtain" aria-hidden="true" />
                <div className="abp-curtain-inner">
                  <span className="abp-principle-num">{item.num}</span>
                  <h3 className="abp-principle-title">{item.title}</h3>
                  <p className="abp-principle-copy">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Experience — Full-Width Hover-Curtain Ledger (Zero Cards) */}
        <section className="abp-exp-section">
          <div className="abp-section-head">
            <span className="abp-kicker">Track Record</span>
            <h2 className="abp-big-h2">
              Where I&apos;ve <em>contributed.</em>
            </h2>
          </div>

          <div className="abp-curtain-list">
            {EXPERIENCES.map((exp, idx) => (
              <article key={idx} className="abp-exp-row">
                <span className="abm-band-curtain" aria-hidden="true" />
                <div className="abp-exp-inner">
                  <span className="abp-exp-period">{exp.period}</span>

                  <div>
                    <h3 className="abp-exp-role">{exp.role}</h3>
                    <p className="abp-exp-org">{exp.organization}</p>
                  </div>

                  <div className="abp-exp-body-col">
                    <p className="abp-exp-desc">{exp.description}</p>
                    <p className="abp-exp-stack">{exp.tags.join(' · ')}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* 6. Edge-to-Edge Warm Sand Closing Band (Cardless) */}
      <section className="abp-sand-closing">
        <div className="art-container">
          <div className="abp-closing-strip">
            <div>
              <span className="abp-kicker">Next Step</span>
              <h2 className="abp-closing-title">Let&apos;s build something worth keeping.</h2>
              <p className="abp-closing-sub">
                Explore my selected case studies or write directly to{' '}
                <strong>{PERSONAL_INFO.email}</strong>.
              </p>
            </div>

            <div className="abp-closing-actions">
              <Link href="/projects" className="abm-btn-primary">
                <span>Explore Projects</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link href="/#contact" className="abm-link-quiet">
                Contact Me &#8599;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

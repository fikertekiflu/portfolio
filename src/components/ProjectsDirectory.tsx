'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PERSONAL_INFO,
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
} from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsDirectory() {
  const [activeCat, setActiveCat] = useState<'All' | ProjectCategory>('All');
  const [liveOnly, setLiveOnly] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const pageRef = useRef<HTMLDivElement>(null);
  const reelPinRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const floatPreviewRef = useRef<HTMLDivElement>(null);
  const repoNumRef = useRef<HTMLDivElement>(null);

  const reelScrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  const filtered = PROJECTS.filter((project) => {
    const matchCat = activeCat === 'All' || project.category === activeCat;
    const matchLive = !liveOnly || Boolean(project.liveUrl);
    return matchCat && matchLive;
  });

  const liveCount = PROJECTS.filter((p) => Boolean(p.liveUrl)).length;

  const countFor = (cat: 'All' | ProjectCategory) =>
    PROJECTS.filter((p) => {
      const matchCat = cat === 'All' || p.category === cat;
      const matchLive = !liveOnly || Boolean(p.liveUrl);
      return matchCat && matchLive;
    }).length;

  /* 1. Hero Curtain Reveal + KPI Counters + 96+ GitHub Scroll Counter */
  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      heroTl
        .from('.gp-mask-line', {
          yPercent: 115,
          duration: 0.95,
          stagger: 0.12,
        })
        .from(
          '.gp-hero-fade',
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
          },
          '-=0.55'
        )
        .from(
          '.gp-rule-wipe',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            ease: 'power3.inOut',
          },
          '-=0.55'
        );

      // Scroll-triggered 96+ counter in the GitHub archive band
      if (repoNumRef.current) {
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: 96,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gp-github-band',
            start: 'top 82%',
            once: true,
          },
          onUpdate: () => {
            if (repoNumRef.current) {
              repoNumRef.current.textContent = `${Math.round(counterObj.val)}+`;
            }
          },
        });
      }

      // Staggered reveal for index directory rows
      gsap.from('.gp-idx-row', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.gp-idx-section',
          start: 'top 82%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  /* 2. GSAP Pinned Horizontal Showcase Reel (rebuilds cleanly when filter changes) */
  useEffect(() => {
    setActiveSlide(0);
    reelScrollTriggerRef.current = null;

    const pinEl = reelPinRef.current;
    const trackEl = reelTrackRef.current;
    if (!pinEl || !trackEl || filtered.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 960px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => Math.max(0, trackEl.scrollWidth - pinEl.clientWidth);

      // Reveal slides crisply on filter change
      gsap.fromTo(
        '.gp-slide',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out' }
      );

      if (filtered.length <= 1 || getScrollAmount() <= 20) {
        if (progressBarRef.current) {
          gsap.set(progressBarRef.current, { scaleX: 1 });
        }
        return;
      }

      const horizontalTween = gsap.to(trackEl, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 240}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, {
                scaleX: Math.max(0.06, self.progress),
              });
            }
            const idx = Math.min(
              filtered.length - 1,
              Math.round(self.progress * (filtered.length - 1))
            );
            setActiveSlide(idx);
          },
        },
      });

      reelScrollTriggerRef.current = horizontalTween.scrollTrigger ?? null;

      // Inner image horizontal parallax per slide using containerAnimation
      const imgs = trackEl.querySelectorAll<HTMLImageElement>('.gp-slide-img');
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6, scale: 1.12 },
          {
            xPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.gp-slide'),
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    mm.add('(max-width: 959px)', () => {
      gsap.fromTo(
        '.gp-slide',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
      );
    });

    ScrollTrigger.refresh();
    return () => {
      mm.revert();
    };
  }, [activeCat, liveOnly, filtered.length]);

  /* 3. GSAP quickTo Floating Preview Cursor Tracker */
  useEffect(() => {
    const el = floatPreviewRef.current;
    if (!el) return;

    quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3.out' });

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
    };
  }, []);

  const handleIndexMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!quickXRef.current || !quickYRef.current) return;
    quickXRef.current(e.clientX + 28);
    quickYRef.current(e.clientY - 95);
  };

  const jumpToSlide = (targetIdx: number) => {
    const st = reelScrollTriggerRef.current;
    if (!st || filtered.length <= 1) {
      setActiveSlide(targetIdx);
      return;
    }
    const ratio = targetIdx / (filtered.length - 1);
    const targetScroll = st.start + (st.end - st.start) * ratio;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const hoveredProject = hoveredId
    ? PROJECTS.find((p) => p.id === hoveredId) ?? null
    : null;

  return (
    <div ref={pageRef} className="gp-page">
      {/* 1. GSAP Masked Architectural Hero Header */}
      <header className="gp-hero">
        <div className="art-container">
          <div className="gp-hero-top gp-hero-fade">
            <Link href="/" className="gp-back-link">
              &larr; Back to Home
            </Link>
            <div className="gp-hero-kpis">
              <span>
                <strong>0{PROJECTS.length}</strong> Flagship
              </span>
              <span>·</span>
              <span className="is-accent">
                <strong>0{liveCount}</strong> Live Online
              </span>
              <span>·</span>
              <span>
                <strong>96+</strong> GitHub Repos
              </span>
            </div>
          </div>

          <div className="gp-hero-grid">
            <h1 className="gp-hero-title">
              <span className="gp-mask-wrap">
                <span className="gp-mask-line">Selected</span>
              </span>
              <span className="gp-mask-wrap">
                <span className="gp-mask-line">
                  <em className="gp-serif-accent">Engineering</em> Work.
                </span>
              </span>
            </h1>

            <div className="gp-hero-right gp-hero-fade">
              <p className="gp-hero-desc">
                Scroll through my selected corporate websites, restaurant &amp; delivery apps, and
                full-stack business systems (ERP, e-commerce, hospital, and workforce) — chosen from{' '}
                <strong>96+ repositories</strong> on GitHub.
              </p>

              {/* Category Filter Controls */}
              <div className="gp-filters">
                <div className="art-cat-bar" role="tablist" aria-label="Filter projects by category">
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

                <button
                  type="button"
                  onClick={() => setLiveOnly((prev) => !prev)}
                  className={`hl-live-toggle ${liveOnly ? 'is-active' : ''}`}
                  aria-pressed={liveOnly}
                >
                  <span className="hl-live-dot" aria-hidden="true" />
                  <span>Live Only</span>
                </button>
              </div>
            </div>
          </div>

          <div className="gp-rule-wipe" aria-hidden="true" />
        </div>
      </header>

      {/* 2. GSAP ScrollTrigger Pinned Horizontal Showcase Reel */}
      {filtered.length === 0 ? (
        <div className="art-container" style={{ paddingBlock: '64px' }}>
          <div className="hl-empty">
            <p>
              Projects in <strong>{activeCat}</strong> are backend and enterprise source
              repositories on GitHub (not publicly deployed).
            </p>
            <button
              type="button"
              onClick={() => setLiveOnly(false)}
              className="art-cat-pill is-active"
            >
              Show Repository Projects
            </button>
          </div>
        </div>
      ) : (
        <section ref={reelPinRef} className="gp-reel-pin" aria-label="Horizontal project reel">
          {/* Top Progress & Counter Bar */}
          <div className="art-container gp-reel-hud">
            <div className="gp-reel-counter">
              <span className="gp-reel-curr">
                {String(activeSlide + 1).padStart(2, '0')}
              </span>
              <span className="gp-reel-sep">/</span>
              <span className="gp-reel-total">
                {String(filtered.length).padStart(2, '0')}
              </span>
            </div>

            <div className="gp-reel-progress-track" aria-hidden="true">
              <span ref={progressBarRef} className="gp-reel-progress-fill" />
            </div>

            <span className="gp-reel-hint">Scroll to glide &rarr;</span>
          </div>

          {/* Horizontal Sliding Filmstrip Track */}
          <div ref={reelTrackRef} className="gp-reel-track">
            {filtered.map((project, idx) => {
              const isLive = Boolean(project.liveUrl);
              const isDarkSlide = idx % 2 === 1;

              return (
                <article
                  key={project.id}
                  className={`gp-slide ${isDarkSlide ? 'is-espresso' : 'is-paper'}`}
                >
                  {/* Visual Side with Inner GSAP Parallax */}
                  <Link href={`/projects/${project.id}`} className="gp-slide-media">
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.subtitle}`}
                      className="gp-slide-img"
                    />
                    <span className={`gp-slide-status ${isLive ? 'is-live' : 'is-repo'}`}>
                      {isLive ? 'Live on Vercel' : 'Not Deployed · Source'}
                    </span>
                  </Link>

                  {/* Editorial Spec Side */}
                  <div className="gp-slide-info">
                    <div className="gp-slide-top">
                      <span className="gp-slide-index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="gp-slide-cat">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <div>
                      <Link href={`/projects/${project.id}`} className="gp-slide-title-link">
                        <h2 className="gp-slide-title">{project.title}</h2>
                      </Link>
                      <p className="gp-slide-sub">{project.subtitle}</p>
                      <p className="gp-slide-desc">{project.description}</p>

                      {!isLive && project.deploymentNote && (
                        <p className="gp-slide-note">{project.deploymentNote}</p>
                      )}
                    </div>

                    <div className="gp-slide-bottom">
                      <div className="gp-slide-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="gp-slide-tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="gp-slide-actions">
                        <Link href={`/projects/${project.id}`} className="gp-btn-primary">
                          <span>Case Study</span>
                          <span aria-hidden="true">&rarr;</span>
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gp-btn-outline"
                          >
                            Live Site &#8599;
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gp-btn-outline"
                        >
                          GitHub &#8599;
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Clickable Bottom Chapter Strip */}
          <div className="art-container gp-reel-chapters">
            {filtered.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => jumpToSlide(idx)}
                className={`gp-chapter-btn ${activeSlide === idx ? 'is-active' : ''}`}
              >
                <span className="gp-chapter-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="gp-chapter-name">{project.keyword}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 3. Interactive Quick-Scan Index with GSAP Floating Cursor Preview */}
      <section
        className="gp-idx-section"
        onMouseMove={handleIndexMouseMove}
        onMouseLeave={() => setHoveredId(null)}
        aria-label="Interactive project directory"
      >
        <div className="art-container">
          <div className="gp-idx-header">
            <div>
              <span className="gp-idx-kicker">Complete Index</span>
              <h2 className="gp-idx-heading">
                Hover any build to <em>preview.</em>
              </h2>
            </div>
            <span className="gp-idx-caption">
              {PROJECTS.length} Selected Projects · {liveCount} Live Online ·{' '}
              {PROJECTS.length - liveCount} Systems on GitHub
            </span>
          </div>

          <div className="gp-idx-list">
            {PROJECTS.map((project, idx) => {
              const isLive = Boolean(project.liveUrl);
              return (
                <div
                  key={project.id}
                  className={`gp-idx-row ${hoveredId === project.id ? 'is-hovered' : ''}`}
                  onMouseEnter={() => setHoveredId(project.id)}
                >
                  <span className="gp-idx-num">{String(idx + 1).padStart(2, '0')}</span>

                  <Link href={`/projects/${project.id}`} className="gp-idx-main">
                    <span className="gp-idx-title">{project.title}</span>
                    <span className="gp-idx-stack">{project.tags.slice(0, 4).join(' · ')}</span>
                  </Link>

                  <span className="gp-idx-cat">{project.category}</span>

                  <span className={`gp-idx-status ${isLive ? 'is-live' : ''}`}>
                    {isLive ? 'Live Online' : 'Not Deployed · GitHub'}
                  </span>

                  <div className="gp-idx-links">
                    <Link href={`/projects/${project.id}`} className="gp-idx-link is-strong">
                      Details &rarr;
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gp-idx-link is-accent"
                      >
                        Live &#8599;
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gp-idx-link"
                    >
                      Repo &#8599;
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* GSAP quickTo Cursor-Following Floating Preview Image */}
        <div
          ref={floatPreviewRef}
          className={`gp-float-preview ${hoveredProject ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          {hoveredProject && (
            <img src={hoveredProject.image} alt="" className="gp-float-preview-img" />
          )}
        </div>
      </section>

      {/* 4. Scroll-Triggered 96+ GitHub Repositories Feature Band */}
      <section className="gp-github-wrap" aria-label="Full GitHub archive">
        <div className="art-container">
          <div className="gp-github-band">
            <div ref={repoNumRef} className="gp-github-num">
              96+
            </div>
            <div className="gp-github-copy-col">
              <span className="gp-github-kicker">Open-Source &amp; Engineering Depth</span>
              <h2 className="gp-github-title">
                Repositories built and published on GitHub.
              </h2>
              <p className="gp-github-desc">
                These 6 showcase builds are only the highlights. Across 96+ repositories on GitHub,
                I&apos;ve shipped production web apps, REST &amp; NestJS backends, Go concurrency
                services, authentication systems, and full-stack platforms.
              </p>
            </div>
            <a
              href={`${PERSONAL_INFO.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="gp-github-cta"
            >
              <span>Browse All 96+ Repos</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

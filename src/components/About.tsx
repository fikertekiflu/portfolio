'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CraftStage {
  num: string;
  short: string;
  headline: string;
  description: string;
  stack: string[];
}

const STAGES: CraftStage[] = [
  {
    num: '01',
    short: 'Frontend',
    headline: 'Interfaces that feel effortless.',
    description:
      'Fast corporate websites, fluid GSAP motion, and clean Next.js frontends shaped for clarity on every screen.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'GSAP'],
  },
  {
    num: '02',
    short: 'Backend',
    headline: 'APIs engineered to endure.',
    description:
      'Modular services, secure authentication flows, and high-concurrency backend architectures built for real load.',
    stack: ['Node.js', 'NestJS', 'Go', 'Python', 'REST'],
  },
  {
    num: '03',
    short: 'Systems',
    headline: 'Built cleanly, shipped live.',
    description:
      'Normalized schemas, Redis caching, 96+ GitHub repositories, and reliable production deployments.',
    stack: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Vercel'],
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const trackTopRef = useRef<HTMLSpanElement>(null);
  const trackBottomRef = useRef<HTMLSpanElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const prevIdxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  const activeStage = STAGES[activeIdx];

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia();

    // Subtle masked entrance for headline (all viewports with motion enabled)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.abk-mask-inner', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    });

    // Desktop GSAP Pinned Kinetic Stage Choreography
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=155%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
            if (nextIdx !== prevIdxRef.current) {
              prevIdxRef.current = nextIdx;
              setActiveIdx(nextIdx);
            }
          },
        },
      });

      stRef.current = tl.scrollTrigger ?? null;

      // Smooth opposing kinetic background typography drift
      if (trackTopRef.current) {
        tl.fromTo(trackTopRef.current, { xPercent: 4 }, { xPercent: -14, ease: 'none' }, 0);
      }
      if (trackBottomRef.current) {
        tl.fromTo(trackBottomRef.current, { xPercent: -10 }, { xPercent: 8, ease: 'none' }, 0);
      }

      // Live continuous Terracotta scroll rail
      if (progressRef.current) {
        tl.fromTo(progressRef.current, { scaleX: 0.08 }, { scaleX: 1, ease: 'none' }, 0);
      }
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, []);

  /* Crisp GSAP morph whenever the active stage switches (via scroll or click) */
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const targets = panel.querySelectorAll('.abk-anim-item');
    gsap.fromTo(
      targets,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.055,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );

    if (progressRef.current && window.innerWidth < 1024) {
      gsap.to(progressRef.current, {
        scaleX: (activeIdx + 1) / STAGES.length,
        duration: 0.42,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
  }, [activeIdx]);

  /* Clicking a stage pill glides the pinned scroll smoothly to that chapter */
  const handleSelectStage = (idx: number) => {
    const st = stRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetProgress = idx === 0 ? 0.14 : idx === 1 ? 0.5 : 0.88;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      prevIdxRef.current = idx;
      setActiveIdx(idx);
    }
  };

  return (
    <section ref={sectionRef} id="about" className="abk-section">
      <div ref={stageRef} className="abk-stage">
        {/* Whisper-Subtle GSAP Parallax Kinetic Typography Backdrop */}
        <div className="abk-backdrop" aria-hidden="true">
          <span ref={trackTopRef} className="abk-bg-word">
            FULL-STACK
          </span>
          <span ref={trackBottomRef} className="abk-bg-word is-bottom">
            DEVELOPER
          </span>
        </div>

        <div className="art-container abk-container">
          <div className="abk-grid">
            {/* LEFT: Clean, Airy Statement + Interactive GSAP Chapter Rail */}
            <div className="abk-left">
              <h2 className="abk-headline">
                <span className="abk-mask">
                  <span className="abk-mask-inner">I&apos;m Fikerte Kiflu —</span>
                </span>
                <span className="abk-mask">
                  <span className="abk-mask-inner">
                    a <em className="abk-serif">Full-Stack Developer</em>
                  </span>
                </span>
                <span className="abk-mask">
                  <span className="abk-mask-inner">crafting fast web products.</span>
                </span>
              </h2>

              {/* Minimal Interactive Scroll-Synced Rail */}
              <div className="abk-rail-wrap">
                <div className="abk-rail-tabs" role="tablist" aria-label="Core craft areas">
                  {STAGES.map((stage, idx) => (
                    <button
                      key={stage.num}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIdx}
                      onClick={() => handleSelectStage(idx)}
                      className={`abk-rail-tab ${idx === activeIdx ? 'is-active' : ''}`}
                    >
                      <span className="abk-tab-num">{stage.num}</span>
                      <span>{stage.short}</span>
                    </button>
                  ))}
                </div>

                <div className="abk-progress-track" aria-hidden="true">
                  <div ref={progressRef} className="abk-progress-fill" />
                </div>
              </div>

              <div className="abk-actions">
                <Link href="/about" className="abk-btn-primary">
                  <span>More About Me</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link href="/projects" className="abk-link-quiet">
                  Selected Work &#8599;
                </Link>
              </div>
            </div>

            {/* RIGHT: Single Focused Morphing Craft Stage (Zero Cards, Zero Bulk) */}
            <div ref={panelRef} className="abk-right" aria-live="polite">
              <div className="abk-stage-top abk-anim-item">
                <span className="abk-big-num">{activeStage.num}</span>
                <span className="abk-stage-count">/ 03</span>
              </div>

              <h3 className="abk-stage-title abk-anim-item">{activeStage.headline}</h3>

              <p className="abk-stage-desc abk-anim-item">{activeStage.description}</p>

              <div className="abk-stack-row abk-anim-item">
                {activeStage.stack.map((tech, idx) => (
                  <React.Fragment key={tech}>
                    <span className="abk-stack-item">{tech}</span>
                    {idx < activeStage.stack.length - 1 && (
                      <span className="abk-stack-sep" aria-hidden="true">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

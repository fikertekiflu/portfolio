'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SPINE_LABELS = [
  'Matrix Technology',
  'Freelance',
  'ALX Program',
  'Bahir Dar Univ.',
];

const SHORT_DATES = ['2025 — NOW', '2025 — NOW', '2023 — 2024', '2022 — 2026'];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const prevIdxRef = useRef(0);

  /* Staggered GSAP entrance when scrolling into the Experience section */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      tl.from('.expb-top-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.85,
        ease: 'power3.inOut',
      }).from(
        '.expb-blade',
        {
          y: 44,
          opacity: 0,
          duration: 0.78,
          stagger: 0.09,
          ease: 'power3.out',
        },
        '-=0.55'
      );
    });

    return () => mm.revert();
  }, []);

  /* Crisp GSAP text rise whenever a blade opens */
  useEffect(() => {
    if (prevIdxRef.current === activeIdx) return;
    prevIdxRef.current = activeIdx;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const activeContent = contentRefs.current[activeIdx];
    if (!activeContent) return;

    const items = activeContent.querySelectorAll('.expb-anim');
    gsap.fromTo(
      items,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.48,
        stagger: 0.045,
        delay: 0.08,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
  }, [activeIdx]);

  return (
    <section ref={sectionRef} id="experience" className="art-section expb-section">
      <div className="art-container">
        <div className="expb-top-rule" aria-hidden="true" />

        {/* 4 Expanding Architectural Blades (Desktop Horizontal Spines / Mobile Accordion) */}
        <div className="expb-deck" role="tablist" aria-label="Experience and education timeline">
          {EXPERIENCES.map((exp, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={`${exp.organization}-${idx}`}
                className={`expb-blade ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => {
                  if (typeof window !== 'undefined' && window.innerWidth >= 960) {
                    setActiveIdx(idx);
                  }
                }}
                onClick={() => setActiveIdx(idx)}
              >
                {/* Top Burnt Terracotta Accent Bar on Active Blade */}
                <span className="expb-top-accent" aria-hidden="true" />

                {/* COLLAPSED SPINE VIEW (Desktop Vertical Architectural Book Spine) */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className="expb-spine"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                >
                  <span className="expb-spine-num">0{idx + 1}</span>
                  <span className="expb-spine-title">{SPINE_LABELS[idx] ?? exp.organization}</span>
                  <span className="expb-spine-foot">
                    <span className="expb-spine-year">{SHORT_DATES[idx] ?? exp.period}</span>
                    <span className="expb-spine-plus" aria-hidden="true">
                      +
                    </span>
                  </span>
                </button>

                {/* EXPANDED EDITORIAL VIEW (Clean Light Cream Spread) */}
                <div
                  ref={(el) => {
                    contentRefs.current[idx] = el;
                  }}
                  className="expb-expanded"
                  aria-hidden={!isActive}
                >
                  <div className="expb-expanded-inner">
                    <div className="expb-head expb-anim">
                      <div className="expb-head-left">
                        <span className="expb-num">0{idx + 1}</span>
                        <span className="expb-type">{exp.type}</span>
                      </div>
                      <span className="expb-period">{exp.period}</span>
                    </div>

                    <div className="expb-body">
                      <h3 className="expb-role expb-anim">{exp.role}</h3>
                      <p className="expb-org expb-anim">{exp.organization}</p>
                      <p className="expb-desc expb-anim">{exp.description}</p>

                      <ul className="expb-bullets expb-anim">
                        {exp.bullets.slice(0, 2).map((bullet, bIdx) => (
                          <li key={bIdx}>
                            <span className="expb-bullet-arrow" aria-hidden="true">
                              &rarr;
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="expb-stack expb-anim">
                      {exp.tags.map((tag, tagIdx) => (
                        <React.Fragment key={tag}>
                          <span>{tag}</span>
                          {tagIdx < exp.tags.length - 1 && (
                            <span className="expb-sep" aria-hidden="true">
                              /
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Service', href: '/#service' },
  { label: 'Portfolio', href: '/projects' },
];

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [scrollSectionIdx, setScrollSectionIdx] = useState(0);

  const dockRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hasPositionedRef = useRef(false);

  const routeIdx = pathname.startsWith('/about')
    ? 1
    : pathname.startsWith('/projects')
      ? 3
      : scrollSectionIdx;

  const activeIdx = hoveredIdx !== null ? hoveredIdx : routeIdx;

  /* Scroll state, 2px reading hairline, and homepage section scroll-spy */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (pathname === '/') {
        const probeY = window.innerHeight * 0.42;
        const portfolioEl = document.getElementById('portfolio');
        const serviceEl = document.getElementById('service');
        const aboutEl = document.getElementById('about');

        if (portfolioEl && portfolioEl.getBoundingClientRect().top <= probeY) {
          setScrollSectionIdx(3);
        } else if (serviceEl && serviceEl.getBoundingClientRect().top <= probeY) {
          setScrollSectionIdx(2);
        } else if (aboutEl && aboutEl.getBoundingClientRect().top <= probeY) {
          setScrollSectionIdx(1);
        } else {
          setScrollSectionIdx(0);
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  /* Pixel-perfect GSAP sliding capsule measurement */
  const movePill = useCallback((idx: number, immediate = false) => {
    const pill = pillRef.current;
    const dock = dockRef.current;
    const target = itemRefs.current[idx];
    if (!pill || !dock || !target) return;

    const dockRect = dock.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    if (targetRect.width === 0) return;

    const left = targetRect.left - dockRect.left - dock.clientLeft;
    const width = targetRect.width;

    gsap.killTweensOf(pill);

    if (immediate) {
      gsap.set(pill, { x: left, width, opacity: 1 });
    } else {
      gsap.to(pill, {
        x: left,
        width,
        opacity: 1,
        duration: 0.38,
        ease: 'power3.out',
      });
    }
  }, []);

  /* Single clean layout effect for initial snap + smooth transitions */
  useLayoutEffect(() => {
    const shouldSnap = !hasPositionedRef.current;
    movePill(activeIdx, shouldSnap);
    hasPositionedRef.current = true;
  }, [activeIdx, movePill]);

  /* Re-snap cleanly after web fonts load or container resizes */
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;

    let cancelled = false;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) movePill(activeIdx, true);
      });
    }

    const ro = new ResizeObserver(() => {
      movePill(activeIdx, true);
    });
    ro.observe(dock);

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [activeIdx, movePill]);

  /* Staggered GSAP entrance for mobile menu drawer */
  useEffect(() => {
    if (!mobileOpen || !drawerRef.current) return;
    const items = drawerRef.current.querySelectorAll('.nav-drawer-anim');
    gsap.fromTo(
      items,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power3.out' }
    );
  }, [mobileOpen]);

  return (
    <>
      {/* Subtle 2px Terracotta Scroll Progress Hairline at Top Edge */}
      <div className="nav-scroll-rail" aria-hidden="true">
        <div ref={progressRef} className="nav-scroll-fill" />
      </div>

      <header className={`nav-shell ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="art-container nav-inner">
          {/* LEFT: Editorial Wordmark Signature */}
          <Link
            href="/"
            className={`nav-brand ${scrolled ? 'is-scrolled' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <span className="nav-brand-dot" aria-hidden="true" />
            <span className="nav-brand-word">FIKERTE</span>
          </Link>

          {/* CENTER: Floating Deep Espresso Dock with Pixel-Exact GSAP Capsule */}
          <nav
            className="nav-dock-wrap"
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div ref={dockRef} className="nav-dock">
              <span ref={pillRef} className="nav-dock-pill" aria-hidden="true" />

              {NAV_LINKS.map((item, idx) => {
                const isHighlighted = idx === activeIdx;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    className={`nav-dock-link ${isHighlighted ? 'is-active' : ''}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* RIGHT: Crisp Terracotta Action CTA + Mobile Trigger */}
          <div className="nav-right-zone">
            <Link href="/#contact" className="nav-cta">
              <span className="nav-cta-text">Let&apos;s Talk</span>
              <span className="nav-cta-arrow" aria-hidden="true">
                &#8599;
              </span>
            </Link>

            <button
              type="button"
              className={`nav-mobile-btn ${mobileOpen ? 'is-open' : ''}`}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              <span>{mobileOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Floating Drawer */}
        {mobileOpen && (
          <div className="art-container">
            <div ref={drawerRef} className="nav-drawer">
              <div className="nav-drawer-links">
                {NAV_LINKS.map((item, idx) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`nav-drawer-link nav-drawer-anim ${
                      idx === routeIdx ? 'is-active' : ''
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="nav-drawer-num">0{idx + 1}</span>
                    <span>{item.label}</span>
                    <span className="nav-drawer-arrow" aria-hidden="true">
                      &#8599;
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href="/#contact"
                className="nav-drawer-cta nav-drawer-anim"
                onClick={() => setMobileOpen(false)}
              >
                <span>Let&apos;s Talk</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

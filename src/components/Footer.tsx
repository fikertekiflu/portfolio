'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_INFO } from '@/data/portfolioData';
import confetti from 'canvas-confetti';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TOPICS = ['Corporate Website', 'Web App / SaaS', 'Enterprise ERP', 'Full-Time Role'];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(PROJECT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.ft-mask-line', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.art-sandwich',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.ft-contact-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ft-contact-grid',
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    try {
      confetti({
        particleCount: 85,
        spread: 68,
        origin: { y: 0.72 },
        colors: ['#FAF7F2', '#1E1B18', '#EFE6DB', '#E8A88A'],
      });
    } catch {
      // Ignore confetti errors
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  const handleCopy = (value: string, key: 'email' | 'phone') => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    `${topic} Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <footer ref={footerRef} id="contact" className="art-footer">
      <div className="art-container">
        {/* Zone 1: Clean Iconic Display CTA — Exact Terracotta Background, Zero Stock Images */}
        <div className="art-sandwich">
          <h2 className="art-sandwich-text">
            <span className="ft-mask-wrap">
              <span className="ft-mask-line">I&apos;D LOVE TO</span>
            </span>
            <span className="ft-mask-wrap">
              <span className="ft-mask-line">HEAR FROM</span>
            </span>
            <span className="ft-mask-wrap">
              <span className="ft-mask-line">YOU!</span>
            </span>
          </h2>
        </div>

        {/* Zone 2: Modern Contact Split (Direct Info Left + Sleek Contact Form Right) */}
        <div className="ft-contact-grid">
          {/* Left: Direct Coordinates & Availability */}
          <div className="ft-info-col ft-contact-reveal">
            <span className="ft-kicker">Start a Conversation</span>
            <h3 className="ft-info-heading">
              Let&apos;s build something <em>dependable.</em>
            </h3>
            <p className="ft-info-copy">
              Have a company website, web app, enterprise ERP project, or software engineering role
              in mind? Send a message using the form or reach me directly below.
            </p>

            <div className="ft-coords-list">
              <button
                type="button"
                className="ft-coord-row"
                onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
              >
                <span className="ft-coord-label">Email</span>
                <span className="ft-coord-val">{PERSONAL_INFO.email}</span>
                <span className="ft-coord-action">
                  {copiedKey === 'email' ? 'Copied ✓' : 'Copy'}
                </span>
              </button>

              <button
                type="button"
                className="ft-coord-row"
                onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
              >
                <span className="ft-coord-label">Phone</span>
                <span className="ft-coord-val">+251 993 817 650</span>
                <span className="ft-coord-action">
                  {copiedKey === 'phone' ? 'Copied ✓' : 'Copy'}
                </span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-coord-row"
              >
                <span className="ft-coord-label">GitHub</span>
                <span className="ft-coord-val">github.com/fikertekiflu</span>
                <span className="ft-coord-action">Open &#8599;</span>
              </a>
            </div>

            <div className="ft-avail-pill">
              <span className="ft-avail-dot" aria-hidden="true" />
              <span>Available for 2026 roles &amp; remote client projects</span>
            </div>
          </div>

          {/* Right: Modern Warm Cream Contact Form Surface */}
          <div className="ft-form-panel ft-contact-reveal">
            {submitted ? (
              <div className="ft-success-box">
                <span className="ft-success-kicker">Message Ready</span>
                <h4 className="ft-success-title">
                  Thank you, <em>{name}.</em>
                </h4>
                <p className="ft-success-copy">
                  Your inquiry about <strong>{topic}</strong> is ready. I typically reply within 24
                  hours — you can also launch your mail app directly below.
                </p>
                <div className="ft-success-actions">
                  <a href={mailtoHref} className="ft-submit-btn">
                    <span>Send via Email App</span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                  <button type="button" onClick={handleReset} className="ft-reset-btn">
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="ft-form">
                <div className="ft-topic-group">
                  <span className="ft-field-label">What are we building?</span>
                  <div className="ft-topic-chips" role="group" aria-label="Project type">
                    {PROJECT_TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`ft-topic-chip ${topic === item ? 'is-active' : ''}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ft-form-row">
                  <div className="ft-field">
                    <label htmlFor="ft-name" className="ft-field-label">
                      Your Name
                    </label>
                    <input
                      id="ft-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Abebe"
                      autoComplete="name"
                      className="ft-input"
                    />
                  </div>

                  <div className="ft-field">
                    <label htmlFor="ft-email" className="ft-field-label">
                      Email Address
                    </label>
                    <input
                      id="ft-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      autoComplete="email"
                      className="ft-input"
                    />
                  </div>
                </div>

                <div className="ft-field">
                  <label htmlFor="ft-message" className="ft-field-label">
                    Tell me about your project or role
                  </label>
                  <textarea
                    id="ft-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview, timeline, or goals..."
                    className="ft-textarea"
                  />
                </div>

                <div className="ft-form-footer">
                  <span className="ft-form-note">Direct reply · {PERSONAL_INFO.email}</span>
                  <button type="submit" className="ft-submit-btn">
                    <span>Send Message</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Zone 3: Footer Wordmark, Links & Copyright */}
        <div className="art-footer-bar">
          <Link href="/" className="art-footer-wordmark">
            FIKERTE.
          </Link>
          <div className="art-footer-links">
            <Link href="/about">About</Link>
            <Link href="/#service">Service</Link>
            <Link href="/projects">Projects</Link>
          </div>
        </div>

        <p className="art-footer-copy">
          &copy; {new Date().getFullYear()} <strong>Fikerte Kiflu</strong> — Full-Stack Software
          Developer. Built with Next.js &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}

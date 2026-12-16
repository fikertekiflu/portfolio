'use client';

import React, { useState } from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { Mail, Phone, Copy, Check, Send, MapPin, ArrowUpRight } from 'lucide-react';
import GithubIcon from '@/components/icons/GithubIcon';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web App',
    message: '',
  });

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  const copyPhone = () => {
    if (PERSONAL_INFO.phone) {
      navigator.clipboard.writeText(PERSONAL_INFO.phone);
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    try {
      confetti({
        particleCount: 90,
        spread: 68,
        origin: { y: 0.62 },
        colors: ['#1B5E4B', '#C95B3C', '#D9A05B', '#2B5978'],
      });
    } catch {
      // Ignore confetti errors in restricted environments
    }

    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="section-wrap">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-num">05</span>
            <span className="section-eyebrow-line" />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            Let&apos;s build <em>something lasting.</em>
          </h2>
          <p className="section-desc">
            Looking for a full-stack engineer for your team, or planning a SaaS or fintech product? Reach out directly or send a note below.
          </p>
        </div>

        <div className="contact-grid reveal">
          {/* Left Column: Direct Coordinates */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <div className="studio-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <div className="status-pill" style={{ marginBottom: '1rem' }}>
                  <span className="status-dot" />
                  <span>Open to Full-Time &amp; Contract Roles</span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.6rem',
                    fontWeight: 500,
                    color: 'var(--ink-primary)',
                    marginBottom: '0.45rem',
                  }}
                >
                  Direct Contact
                </h3>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  Based in Ethiopia and collaborating smoothly across global remote time zones.
                </p>
              </div>

              {/* Email Box */}
              <div
                style={{
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: '14px',
                  padding: '1rem 1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={17} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code)', color: 'var(--ink-muted)' }}>
                      EMAIL
                    </div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-secondary"
                  style={{
                    padding: '0.42rem 0.8rem',
                    fontSize: '0.76rem',
                    flexShrink: 0,
                    borderColor: emailCopied ? 'var(--accent-primary)' : undefined,
                    color: emailCopied ? 'var(--accent-primary)' : undefined,
                  }}
                >
                  {emailCopied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone Box */}
              <div
                style={{
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: '14px',
                  padding: '1rem 1.1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    title="Call directly"
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      background: 'var(--accent-warm-soft)',
                      color: 'var(--accent-warm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={17} />
                  </a>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-code)', color: 'var(--ink-muted)' }}>
                      PHONE / WHATSAPP / TELEGRAM
                    </div>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        display: 'block',
                      }}
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyPhone}
                  className="btn-secondary"
                  style={{
                    padding: '0.42rem 0.8rem',
                    fontSize: '0.76rem',
                    flexShrink: 0,
                    borderColor: phoneCopied ? 'var(--accent-primary)' : undefined,
                    color: phoneCopied ? 'var(--accent-primary)' : undefined,
                  }}
                >
                  {phoneCopied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{phoneCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Location & GitHub */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.7rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-hairline)',
                  fontSize: '0.88rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <MapPin size={16} style={{ color: 'var(--accent-warm)' }} />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <GithubIcon size={16} style={{ color: 'var(--ink-primary)' }} />
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--ink-primary)',
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                    }}
                  >
                    <span>github.com/fikertekiflu</span>
                    <ArrowUpRight size={14} style={{ color: 'var(--ink-muted)' }} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Inquiry Form */}
          <div className="studio-card" style={{ padding: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            {formSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)',
                    margin: '0 auto 1.25rem',
                  }}
                >
                  <Check size={26} />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.7rem',
                    fontWeight: 500,
                    color: 'var(--ink-primary)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Message Received
                </h3>
                <p
                  style={{
                    color: 'var(--ink-secondary)',
                    fontSize: '0.94rem',
                    maxWidth: '380px',
                    margin: '0 auto 1.75rem',
                    lineHeight: 1.65,
                  }}
                >
                  Thank you for reaching out, {formData.name}. I&apos;ll follow up at{' '}
                  <strong style={{ color: 'var(--accent-primary)' }}>{formData.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      projectType: 'Full-Stack Web App',
                      message: '',
                    });
                  }}
                  className="btn-secondary"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.55rem',
                      fontWeight: 500,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    Send a Note
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                    Tell me a bit about your role, product idea, or timeline.
                  </p>
                </div>

                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className="field-label">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="field-input"
                  >
                    <option value="Full-Stack Web App">Full-Stack Web App / SaaS</option>
                    <option value="Backend & Microservices">Backend &amp; Microservices (Go / Node.js)</option>
                    <option value="Full-Time Role">Full-Time Software Engineer Role</option>
                    <option value="Consulting / Freelance">Consulting / Freelance</option>
                    <option value="Open Source Collaboration">Open Source Collaboration</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Share your goals, tech stack, and rough timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="field-input"
                    style={{ resize: 'vertical' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
                  <span>Send Message</span>
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

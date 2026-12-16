'use client';

import React from 'react';

const GLOW_TILES = [
  { top: '88px', left: '176px', variant: '' },
  { top: '176px', left: '88px', variant: 'soft' },
  { top: '88px', right: '264px', variant: 'warm' },
  { top: '176px', right: '176px', variant: '' },
  { top: '264px', left: '264px', variant: 'warm' },
  { top: '352px', right: '88px', variant: 'soft' },
  { top: '264px', right: '352px', variant: 'soft' },
  { top: '440px', left: '176px', variant: 'soft' },
];

export default function Hero() {
  return (
    <section className="art-hero">
      {/* Artiflo Square Matrix Grid + Scattered Soft Terracotta Glow Tiles */}
      <div className="art-hero-grid" aria-hidden="true" />
      <div className="art-hero-tiles" aria-hidden="true">
        {GLOW_TILES.map((tile, idx) => (
          <span
            key={idx}
            className={`art-glow-tile ${tile.variant}`}
            style={{
              top: tile.top,
              left: tile.left,
              right: tile.right,
            }}
          />
        ))}
      </div>

      {/* Centered Editorial Poster Stage — Flanked Cards Never Cover Headline */}
      <div className="art-container art-hero-center">
        <div className="art-hero-stage">
          {/* Left Compact Warm-Matched Floating Card */}
          <article className="art-float-card is-left">
            <div className="art-float-card-media">
              <img
                src="https://images.unsplash.com/photo-1634835819643-a28aa6288d99?auto=format&fit=crop&w=640&q=85"
                alt="Warm sunlit wooden desk with MacBook and coffee"
                className="art-float-card-img"
              />
            </div>
            <div className="art-float-card-body">
              <h2 className="art-float-card-title">Scale</h2>
              <p className="art-float-card-text">
                Fast Next.js &amp; TypeScript apps engineered for real users.
              </p>
            </div>
          </article>

          {/* Center Catchy Sentence Headline — 100% Unobstructed */}
          <h1 className="art-display-one">
            I Build Fast Apps
            <br />
            People <span className="art-display-accent">Love</span> Using.
          </h1>

          {/* Right Compact Warm-Matched Floating Card */}
          <article className="art-float-card is-right">
            <div className="art-float-card-media">
              <img
                src="https://images.unsplash.com/photo-1758974643303-df01b895e6a7?auto=format&fit=crop&w=640&q=85"
                alt="Minimalist sunlit warm beige workspace with laptop"
                className="art-float-card-img"
              />
            </div>
            <div className="art-float-card-body">
              <h2 className="art-float-card-title">Precision</h2>
              <p className="art-float-card-text">
                Corporate sites, SaaS &amp; Go backends built clean.
              </p>
            </div>
          </article>
        </div>
      </div>

      {/* Hero Bottom Split Strip */}
      <div className="art-container">
        <div className="art-hero-bottom">
          <p className="art-hero-tagline">
            Hi, I&apos;m Fikerte Kiflu — Full-Stack
            <br />
            Software Developer
          </p>
          <p className="art-hero-since">Since 2023</p>
        </div>
      </div>
    </section>
  );
}

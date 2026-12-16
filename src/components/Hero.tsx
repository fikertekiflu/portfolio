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
          {/* Left Compact Project Preview Card — Real Portfolio Visual */}
          <article className="art-float-card is-left">
            <div className="art-float-card-media">
              <img
                src="/projects/super-erp.jpg"
                alt="SuperERP modular enterprise operations interface"
                className="art-float-card-img"
              />
            </div>
            <div className="art-float-card-body">
              <h2 className="art-float-card-title">Enterprise ERP</h2>
              <p className="art-float-card-text">
                Multi-module NestJS, PostgreSQL &amp; Next.js business systems.
              </p>
            </div>
          </article>

          {/* Center Catchy Sentence Headline — 100% Unobstructed */}
          <h1 className="art-display-one">
            I Build Fast Apps
            <br />
            People <span className="art-display-accent">Love</span> Using.
          </h1>

          {/* Right Compact Project Preview Card — Real Portfolio Visual */}
          <article className="art-float-card is-right">
            <div className="art-float-card-media">
              <img
                src="/projects/rome-delivery.jpg?v=2"
                alt="Rome Restaurant online ordering and delivery web app"
                className="art-float-card-img"
              />
            </div>
            <div className="art-float-card-body">
              <h2 className="art-float-card-title">Live Web Apps</h2>
              <p className="art-float-card-text">
                Food ordering, reservations &amp; corporate platforms live online.
              </p>
            </div>
          </article>
        </div>
      </div>

      {/* Hero Bottom Split Strip */}
      <div className="art-container">
        <div className="art-hero-bottom">
          <p className="art-hero-tagline">
            Hi, I&apos;m Fikerte (Fikir) — Full-Stack
            <br />
            Engineer · Addis Ababa
          </p>
          <p className="art-hero-since">Since 2022</p>
        </div>
      </div>
    </section>
  );
}

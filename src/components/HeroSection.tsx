"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_PILLS = [
  { label: "HR Consultancy", href: "/services#hr-consultancy" },
  { label: "Tours & Travels", href: "/services#tours-travels" },
  { label: "Study Abroad", href: "/services#study-abroad" },
  { label: "Document Attestation", href: "/services#document-attestation" },
];

const HERO_TRAIN_CARDS = [
  { label: "HR Consultancy", image: "/images/train-hr.jpg", href: "/services#hr-consultancy" },
  { label: "Tours & Travels", image: "/images/train-travel.jpg", href: "/services#tours-travels" },
  { label: "Documentation", image: "/images/train-docs.jpg", href: "/services#document-attestation" },
  { label: "Study Abroad", image: "/images/train-study.jpg", href: "/services#study-abroad" },
];

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-intro-screen">
          <div className="hero-headline-grid">
          <motion.h1
            className="hero-display-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: LUXURY_EASE }}
          >
            YOUR TRUSTED
            <br />
            PARTNER FOR
            <br />
            <span className="hero-title-accent-row">
              <span className="hero-sky-badge" aria-label="Premier Global Consultancy from Kerala, India">
                <span className="hero-sky-badge-main">
                  <span>GLOBAL CONSULTANCY</span>
                  <span>HR · STUDY · TRAVEL · VISA</span>
                </span>
                <span className="hero-sky-badge-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </span>
              <span className="hero-title-highlight">GLOBAL</span>
            </span>
            OPPORTUNITIES
          </motion.h1>

          <motion.div
            className="hero-top-aside"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: LUXURY_EASE }}
          >
            <p>
              End-to-end advisory for overseas careers, university admissions, curated travel, and official attestation.
            </p>
            <div className="hero-cta-group">
              <a href="#contact" className="pill-cta">
                <span>Let&apos;s Talk</span>
                <span className="pill-cta-circle" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
              <Link href="/services" className="hero-secondary-link">
                Explore Services &rarr;
              </Link>
            </div>
          </motion.div>
        </div>

          <div className="hero-orbit-wrap" aria-hidden="true">
            <div className="hero-orbit-scene">
              <svg className="hero-globe-svg" viewBox="0 0 120 120" fill="none">
                <defs>
                  <radialGradient id="realBlueOcean" cx="38%" cy="34%" r="68%">
                    <stop offset="0%" stopColor="#3B8BFF" />
                    <stop offset="45%" stopColor="#1252B8" />
                    <stop offset="82%" stopColor="#08286B" />
                    <stop offset="100%" stopColor="#04153B" />
                  </radialGradient>
                  <radialGradient id="globeAtmosphere" cx="50%" cy="50%" r="50%">
                    <stop offset="75%" stopColor="rgba(59, 139, 255, 0)" />
                    <stop offset="100%" stopColor="rgba(83, 196, 255, 0.35)" />
                  </radialGradient>
                  <clipPath id="globeClip">
                    <circle cx="60" cy="60" r="34" />
                  </clipPath>
                </defs>

                {/* Outer dashed gold orbit */}
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  stroke="rgba(212, 150, 23, 0.5)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* 3D Blue Ocean Sphere */}
                <circle cx="60" cy="60" r="34" fill="url(#realBlueOcean)" />

                {/* Continents clipped to sphere */}
                <g clipPath="url(#globeClip)" fill="#7EC8FF" fillOpacity="0.48">
                  <path d="M35 42C39 36 47 35 51 39C54 42 52 48 48 51C45 53 48 59 45 63C42 66 37 64 35 58C33 52 32 47 35 42Z" />
                  <path d="M55 33C63 31 74 34 80 41C85 46 84 54 78 57C73 59 71 54 66 55C62 56 64 62 68 65C71 68 68 77 63 79C58 80 54 72 54 65C54 58 50 54 52 47C53 42 51 35 55 33Z" />
                  <path d="M74 67C79 65 86 68 87 74C88 79 82 83 76 81C72 79 70 70 74 67Z" />
                  <path d="M39 67C44 68 49 74 47 81C45 87 38 87 35 81C33 75 35 66 39 67Z" />
                </g>

                {/* Subtle latitude/longitude & atmosphere rim */}
                <ellipse cx="60" cy="60" rx="18" ry="34" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="0.9" />
                <line x1="26" y1="60" x2="94" y2="60" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="0.9" />
                <circle cx="60" cy="60" r="34" fill="url(#globeAtmosphere)" stroke="rgba(126, 200, 255, 0.45)" strokeWidth="1" />
              </svg>
              <div className="hero-plane-orbit">
                <svg className="hero-plane-icon" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
                    fill="#D49617"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="hero-train-wrap" aria-label="Services showcase">
            <div className="hero-train-track">
              {[0, 1, 2].map((dup) => (
                <div key={dup} className="hero-train-group" aria-hidden={dup > 0}>
                  {HERO_TRAIN_CARDS.map((card) => (
                    <Link key={`${dup}-${card.label}`} href={card.href} className="hero-train-card">
                      <img src={card.image} alt={card.label} />
                      <span className="hero-train-label">{card.label}</span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rounded Editorial Visual Banner */}
        <motion.div
          className="hero-visual-banner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
        >
          <img
            src="/images/hero-reception.jpg"
            alt="TR Associates reception desk and office in Padikkal, Kerala"
            className="hero-visual-img"
          />

          <div className="hero-visual-chips">
            <div className="hero-chip-group">
              {HERO_PILLS.map((pill) => (
                <Link key={pill.label} href={pill.href} className="hero-chip">
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Editorial Meta Row */}
        <div className="hero-bottom-meta">
          <div className="hero-rating-block">
            <span className="hero-rating-label">
              TRUSTED BY CANDIDATES,
              <br />
              STUDENTS &amp; TRAVELERS
            </span>
            <div className="stars-row" aria-label="5 out of 5 stars">
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
              <span>&#9733;</span>
            </div>
          </div>

          <p className="hero-bottom-desc">
            From HR Consultancy and Study Abroad admissions to Embassy Attestation, Apostille legalization, Visa
            Documentation Services, and Travel Medical Insurance — TR Associates delivers transparent, compliant guidance
            from Kerala to the world.
          </p>
        </div>
      </div>
    </section>
  );
}

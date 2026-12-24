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

          <hr className="hero-rule" />

        <div className="hero-sub-bar">
          <div className="hero-tagline-pair">
            <span>GLOBAL MOBILITY.</span>
            <span>TRUSTED PRECISION.</span>
          </div>
          <p className="hero-sub-copy">
            Helping skilled professionals, students, and international travelers navigate visas, admissions, and
            attestation with complete transparency.
          </p>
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

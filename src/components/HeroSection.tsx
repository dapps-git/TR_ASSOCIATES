"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const HERO_SERVICES = [
  {
    label: "HR Consultancy",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="10" r="3.5" fill="currentColor" />
        <circle cx="8.5" cy="12" r="2.7" fill="currentColor" opacity="0.85" />
        <circle cx="23.5" cy="12" r="2.7" fill="currentColor" opacity="0.85" />
        <path d="M10.5 23C10.5 19.7 13 17.5 16 17.5C19 17.5 21.5 19.7 21.5 23H10.5Z" fill="currentColor" />
        <path
          d="M4.5 22.5C4.5 20 6.3 18.2 8.7 18.2C9.6 18.2 10.4 18.5 11 19C9.6 20 8.8 21.2 8.6 22.5H4.5Z"
          fill="currentColor"
          opacity="0.85"
        />
        <path
          d="M27.5 22.5H23.4C23.2 21.2 22.4 20 21 19C21.6 18.5 22.4 18.2 23.3 18.2C25.7 18.2 27.5 20 27.5 22.5Z"
          fill="currentColor"
          opacity="0.85"
        />
      </svg>
    ),
  },
  {
    label: "Tours & Travels",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M25.5 7.5L19.5 13.5L23.5 23.5L21 26L15.5 17.5L11 22L11.5 25.5L9.5 27L7.5 22.5L3 20.5L4.5 18.5L8 19L12.5 14.5L4 9L6.5 6.5L16.5 10.5L22.5 4.5C23.5 3.5 25 3.5 25.8 4.3C26.5 5 26.5 6.5 25.5 7.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Study Abroad",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 6L4 12L16 18L28 12L16 6Z" fill="currentColor" />
        <path
          d="M9 15.5V21.5C9 23.5 12.1 25.5 16 25.5C19.9 25.5 23 23.5 23 21.5V15.5L16 19L9 15.5Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path d="M26 13.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="26" cy="22" r="1.4" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Document Attestation",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M8 5H18L23 10V25C23 26.1 22.1 27 21 27H8C6.9 27 6 26.1 6 25V7C6 5.9 6.9 5 8 5Z"
          fill="currentColor"
        />
        <path d="M17.5 5.5V10.5H22.5" fill="#E9F2FF" />
        <path d="M9.5 13H16.5M9.5 17H14.5M9.5 21H13" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="21.5" cy="22.5" r="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M19.3 22.5L20.8 24L23.8 21"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        {/* Left Column */}
        <div className="hero-content">
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
          >
            <span className="hero-title-line1">Your Trusted Partner for</span>
            <span className="hero-highlight">Global Opportunities</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
          >
            Expert solutions in HR Consultancy, Tours &amp; Travels, Study Abroad and Document Attestation.
          </motion.p>

          <motion.div
            className="hero-cta-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: LUXURY_EASE }}
          >
            <a href="#services" className="btn btn-primary btn-hero">
              <span>Explore Our Services</span>
              <svg className="btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8H13M13 8L9 4M13 8L9 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </motion.div>

          {/* 4 Service Icons Row (Single horizontal row on desktop & mobile) */}
          <div className="hero-services-strip" role="list" aria-label="Core Services">
            {HERO_SERVICES.map((service, index) => (
              <motion.a
                key={service.label}
                href="#services"
                className="hero-service-item"
                role="listitem"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.34 + index * 0.08,
                  ease: LUXURY_EASE,
                }}
              >
                <span className="hero-service-icon">{service.icon}</span>
                <span className="hero-service-label">{service.label}</span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Column Spacer (keeps hero-bg globe & airplane clear on desktop) */}
        <div className="hero-visual-spacer" aria-hidden="true" />
      </div>

      {/* Full-Bleed Hero Background Image (Desktop + Mobile) */}
      <div className="hero-bg-layer" aria-hidden="true">
        <picture className="hero-bg-picture">
          <source media="(max-width: 860px)" srcSet="/images/hero-bg-mobile.jpg" />
          <img src="/images/hero-bg.jpg" alt="" className="hero-bg-img" />
        </picture>
        <span className="hero-sun-glow" />
      </div>
    </section>
  );
}


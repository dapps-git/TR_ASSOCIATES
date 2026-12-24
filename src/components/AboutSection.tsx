"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-editorial-grid">
        <motion.div
          className="about-left-col"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">ABOUT US</span>
          <h2 className="section-title">Bridging Ambition with Global Excellence</h2>

          <div className="stars-row" aria-label="5 star consultancy rating">
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
          </div>

          <div className="about-photo-card">
            <img
              src="/images/about-office.jpg"
              alt="TR Associates office reception and consultancy lounge in Padikkal"
              className="about-photo"
            />
          </div>
        </motion.div>

        <motion.div
          className="about-right-col"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: LUXURY_EASE }}
        >
          <p className="about-lead">
            Based in Padikkal, Kerala, TR Associates is a premier international consultancy delivering trusted,
            end-to-end solutions for career mobility, overseas education, curated travel, and official document
            legalization.
          </p>
          <p className="about-text">
            Whether you are an organization seeking skilled professionals, a student aiming for top global universities,
            or a traveler requiring seamless visa documentation and travel medical insurance, our experienced specialists
            handle every step with precision, integrity, and care.
          </p>

          <div>
            <a href="#contact" className="pill-cta">
              <span>Speak With Our Advisors</span>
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
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-value">100%</span>
              <span className="stat-label">Verified &amp; Transparent Process</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">15+</span>
              <span className="stat-label">Global Destinations &amp; Pathways</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

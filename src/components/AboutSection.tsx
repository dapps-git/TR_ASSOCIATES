"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          <div className="about-divider-heading">
            <span>ABOUT US</span>
          </div>
          <h2 className="section-title">Bridging Ambition with Global Excellence</h2>
          <p className="section-lead">
            Based in Kerala, India, TR Associates is a premier international consultancy delivering trusted, end-to-end
            solutions for career mobility, overseas education, curated travel, and official document legalization.
          </p>
          <p className="about-text">
            Whether you are an organization seeking skilled professionals, a student aiming for top global universities,
            or a traveler requiring seamless visa documentation and travel medical insurance, our experienced specialists
            handle every step with precision, integrity, and care.
          </p>
          <div className="about-actions">
            <a href="#contact" className="btn btn-primary">
              <span>Speak With Our Advisors</span>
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
          </div>
        </motion.div>

        <motion.div
          className="about-photo-wrap"
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.12, ease: LUXURY_EASE }}
        >
          <img
            src="/images/about-consultancy.jpg"
            alt="TR Associates international consultancy advisors"
            className="about-photo"
          />
        </motion.div>
      </div>
    </section>
  );
}

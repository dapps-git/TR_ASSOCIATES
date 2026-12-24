"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function TrustSection() {
  return (
    <section className="section trust-section" id="why-us">
      <div className="container">
        <motion.div
          className="trust-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          <div className="trust-badge-box">
            <span className="trust-badge-num">100%</span>
            <span className="trust-badge-label">Verified &amp; Transparent Guidance</span>
          </div>

          <div className="trust-pillars-grid">
            <div className="trust-pillar">
              <strong>International Reach</strong>
              <p>Connecting talent, students, and travelers across GCC, Europe, UK, and beyond.</p>
            </div>
            <div className="trust-pillar">
              <strong>End-to-End Compliance</strong>
              <p>Embassy attestation, apostille, visa documentation, and travel medical insurance.</p>
            </div>
            <div className="trust-pillar">
              <strong>Dedicated Advisory</strong>
              <p>Personalized consultation from initial assessment to successful departure.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

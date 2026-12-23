"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const DESTINATIONS = [
  {
    tag: "Middle East & GCC",
    title: "UAE, Saudi Arabia, Qatar & Oman",
    description: "HR recruitment, employment visa documentation, and embassy attestation services.",
  },
  {
    tag: "Europe & UK",
    title: "United Kingdom, Germany & Schengen",
    description: "Study abroad admissions, Schengen visa documentation, and travel medical insurance.",
  },
  {
    tag: "North America & Oceania",
    title: "Canada, USA & Australia",
    description: "University pathways, apostille legalization, and curated international travel support.",
  },
];

export function DestinationsSection() {
  return (
    <section className="section destinations-section" id="destinations">
      <div className="container">
        <motion.div
          className="section-divider-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <span>GLOBAL DESTINATIONS</span>
        </motion.div>

        <div className="destinations-grid">
          {DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.tag}
              className="destination-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
            >
              <span className="destination-tag">{dest.tag}</span>
              <h3>{dest.title}</h3>
              <p>{dest.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


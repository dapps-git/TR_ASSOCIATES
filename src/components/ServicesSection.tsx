"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    slug: "hr-consultancy",
    title: "HR Consultancy",
    image: "/images/service-hr.jpg",
    imageAlt: "HR Consultancy and overseas talent recruitment",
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
    slug: "tours-travels",
    title: "Tours & Travels",
    image: "/images/service-travel.jpg",
    imageAlt: "International Tours and Travels",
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
    slug: "study-abroad",
    title: "Study Abroad",
    image: "/images/service-study.jpg",
    imageAlt: "Study Abroad university campus",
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
    slug: "document-attestation",
    title: "Document Attestation",
    image: "/images/service-attestation.jpg",
    imageAlt: "Document Attestation and Visa Documentation Services",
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

export function ServicesSection() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <motion.div
          className="section-divider-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <span>OUR SERVICES</span>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.58,
                delay: index * 0.1,
                ease: LUXURY_EASE,
              }}
            >
              <Link href={`/services#${service.slug}`} className="service-card service-card--square">
                <div className="service-card-media service-card-media--square">
                  <img src={service.image} alt={service.imageAlt} className="service-card-img" />
                </div>
                <div className="service-card-body service-card-body--compact">
                  <div className="service-card-icon">{service.icon}</div>
                  <h3 className="service-card-title">{service.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

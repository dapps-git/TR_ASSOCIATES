"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const SERVICES = [
  {
    num: "01",
    slug: "hr-consultancy",
    title: "HR Consultancy",
    subtitle: "Overseas recruitment & workforce mobilization",
    image: "/images/service-hr.jpg",
    imageAlt: "HR Consultancy and overseas talent recruitment",
  },
  {
    num: "02",
    slug: "tours-travels",
    title: "Tours & Travels",
    subtitle: "Flight ticketing, holidays & travel medical insurance",
    image: "/images/service-travel.jpg",
    imageAlt: "International Tours and Travels",
  },
  {
    num: "03",
    slug: "study-abroad",
    title: "Study Abroad",
    subtitle: "University admissions, scholarships & student visas",
    image: "/images/service-study.jpg",
    imageAlt: "Study Abroad university campus",
  },
  {
    num: "04",
    slug: "document-attestation",
    title: "Document Attestation",
    subtitle: "Embassy attestation, apostille & visa documentation",
    image: "/images/service-attestation.jpg",
    imageAlt: "Document Attestation and Visa Documentation Services",
  },
];

export function ServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <div className="services-header-grid">
          <div className="services-header-left">
            <span className="section-eyebrow">OUR SERVICES</span>
            <h2 className="section-title">Core Global Solutions</h2>
          </div>

          <p className="services-header-desc">
            Dedicated specialists for overseas hiring, admissions, visas, and travel insurance.
          </p>

          <Link href="/services" className="pill-cta">
            <span>Explore All Services</span>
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
          </Link>
        </div>

        <div className="services-carousel-wrap">
          <button
            type="button"
            className="carousel-nav-btn carousel-nav-btn--prev"
            aria-label="Previous services"
            onClick={() => scrollTrack("prev")}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div className="services-track" ref={trackRef}>
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: LUXURY_EASE }}
              >
                <Link href={`/services#${service.slug}`} className="service-slide-card">
                  <div className="service-slide-media">
                    <img src={service.image} alt={service.imageAlt} className="service-slide-img" />
                    <span className="service-slide-badge">{service.num}</span>
                  </div>
                  <div className="service-slide-meta">
                    <div>
                      <h3 className="service-slide-title">{service.title}</h3>
                      <p className="service-slide-sub">{service.subtitle}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <button
            type="button"
            className="carousel-nav-btn"
            aria-label="Next services"
            onClick={() => scrollTrack("next")}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M7.5 5L12.5 10L7.5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

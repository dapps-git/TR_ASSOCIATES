"use client";

import React from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const DETAILED_SERVICES = [
  {
    num: "01",
    slug: "hr-consultancy",
    title: "HR Consultancy",
    image: "/images/service-hr.jpg",
    description:
      "Strategic overseas recruitment, skilled and executive placement, employer compliance, and end-to-end workforce mobilization tailored to international industry standards.",
  },
  {
    num: "02",
    slug: "tours-travels",
    title: "Tours & Travels",
    image: "/images/service-travel.jpg",
    description:
      "Curated international and domestic holiday packages, global flight ticketing, corporate itinerary management, and comprehensive Travel Medical Insurance.",
  },
  {
    num: "03",
    slug: "study-abroad",
    title: "Study Abroad",
    image: "/images/service-study.jpg",
    description:
      "End-to-end overseas admissions guidance, global university selection, scholarship and SOP support, student visa filing, and pre-departure orientation.",
  },
  {
    num: "04",
    slug: "document-attestation",
    title: "Document Attestation",
    image: "/images/service-attestation.jpg",
    description:
      "Fast, reliable HRD, Home Department, MEA, and Embassy Attestation, Apostille legalization for Hague Convention countries, and complete Visa Documentation Services.",
  },
];

export default function ServicesPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed-logo-watermark" aria-hidden="true">
        <img src="/images/tr-logo.png" alt="" />
      </div>

      <Navbar />
      <main className="page-main services-inner-main">
        <section className="section" style={{ borderTop: "none", padding: 0 }}>
          <div className="container">
            <span className="section-eyebrow">OUR SERVICES</span>

            <div className="services-detail-grid">
              {DETAILED_SERVICES.map((service, index) => (
                <motion.article
                  key={service.slug}
                  id={service.slug}
                  className="service-detail-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: LUXURY_EASE }}
                >
                  <div className="service-detail-media">
                    <img src={service.image} alt={service.title} className="service-detail-img" />
                    <span className="service-slide-badge">{service.num}</span>
                  </div>
                  <div className="service-detail-body">
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <div>
                      <Link href="/#contact" className="pill-cta">
                        <span>Enquire Now</span>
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
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </MotionConfig>
  );
}

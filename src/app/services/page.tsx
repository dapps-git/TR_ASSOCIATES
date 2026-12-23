"use client";

import React from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const DETAILED_SERVICES = [
  {
    slug: "hr-consultancy",
    title: "HR Consultancy",
    image: "/images/service-hr.jpg",
    description:
      "Strategic overseas recruitment, talent sourcing, and workforce mobilization tailored to international industry standards.",
    bullets: [
      "Skilled, technical, and executive placement",
      "Employer compliance, trade testing & screening",
      "End-to-end onboarding & mobilization support",
    ],
  },
  {
    slug: "tours-travels",
    title: "Tours & Travels",
    image: "/images/service-travel.jpg",
    description:
      "Curated international & domestic travel packages, flight ticketing, and comprehensive Travel Medical Insurance.",
    bullets: [
      "Global flight bookings & custom holiday packages",
      "Travel Medical Insurance coverage for all destinations",
      "Corporate travel & group itinerary management",
    ],
  },
  {
    slug: "study-abroad",
    title: "Study Abroad",
    image: "/images/service-study.jpg",
    description:
      "End-to-end overseas admissions guidance, university selection, scholarship support, and student visa assistance.",
    bullets: [
      "Global university & course selection",
      "Offer letters, SOP & scholarship guidance",
      "Student visa filing & pre-departure orientation",
    ],
  },
  {
    slug: "document-attestation",
    title: "Document Attestation",
    image: "/images/service-attestation.jpg",
    description:
      "Fast, reliable Embassy Attestation, MEA & Apostille legalization, and complete Visa Documentation Services.",
    bullets: [
      "Visa Documentation Services for work, study & visit",
      "HRD, Home Department, MEA & Embassy attestation",
      "Apostille legalization for Hague Convention countries",
    ],
  },
];

export default function ServicesPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="services-inner-main">
        <section className="section">
          <div className="container">
            <div className="section-divider-heading">
              <span>OUR SERVICES</span>
            </div>

            <div className="services-detail-grid">
              {DETAILED_SERVICES.map((service, index) => (
                <motion.article
                  key={service.slug}
                  id={service.slug}
                  className="service-detail-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: LUXURY_EASE }}
                >
                  <div className="service-detail-media">
                    <img src={service.image} alt={service.title} />
                  </div>
                  <div className="service-detail-body">
                    <h2>{service.title}</h2>
                    <p>{service.description}</p>
                    <ul className="service-card-list">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <Link href="/#contact" className="btn btn-primary btn-sm">
                      <span>Enquire Now</span>
                      <svg className="btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M3 8H13M13 8L9 4M13 8L9 12"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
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


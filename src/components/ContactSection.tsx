"use client";

import React from "react";
import { motion } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <span className="section-eyebrow">CONTACT US</span>
          <h2 className="section-title">Visit or Reach Our Advisors</h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-map-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="map-frame-wrap">
              <iframe
                title="TR Associates Location Map — Padikkal, Velimukku, Malappuram"
                src="https://www.google.com/maps?q=Padikkal,+Velimukku,+Malappuram,+Kerala+676317&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="map-card-footer">
              <div>
                <strong>Padikkal, Velimukku</strong>
                <span>Malappuram District, Kerala 676317</span>
              </div>
              <a
                href="https://maps.app.goo.gl/tAwNkSLgpyJPDcqLA?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-cta"
              >
                <span>Google Maps</span>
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
          </motion.div>

          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: LUXURY_EASE }}
          >
            <h3 className="contact-info-heading">Contact Information</h3>
            <p className="contact-info-sub">
              We are available to assist you in person at our Padikkal office or via phone and email.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22 16.92V19.92C22 20.47 21.56 20.93 21.01 20.96C20.31 21 19.6 21 18.88 20.94C10.97 20.23 4.65 13.91 3.94 6C3.88 5.28 3.88 4.57 3.92 3.87C3.95 3.32 4.41 2.88 4.96 2.88H7.96C8.45 2.88 8.87 3.24 8.94 3.72C9.12 4.96 9.48 6.17 10 7.3C10.17 7.67 10.07 8.11 9.77 8.39L8.24 9.81C9.56 12.24 11.55 14.23 13.98 15.55L15.4 14.02C15.68 13.72 16.12 13.62 16.49 13.79C17.62 14.31 18.83 14.67 20.07 14.85C20.55 14.92 20.91 15.34 20.91 15.83Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <span className="contact-label">Phone Numbers</span>
                  <div className="contact-value-stack">
                    <a href="tel:+917025100020">+91 7025100020</a>
                    <a href="tel:+917025100021">+91 7025100021</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <span className="contact-label">Email Address</span>
                  <a href="mailto:trassociatesinternational@gmail.com" className="contact-email">
                    trassociatesinternational@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 21C16 17.2 19 13.8 19 10C19 6.13 15.87 3 12 3C8.13 3 5 6.13 5 10C5 13.8 8 17.2 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <div>
                  <span className="contact-label">Office Address</span>
                  <address className="contact-address">
                    <strong>TR Associates</strong>
                    <br />
                    First Floor, Shop/Door No: 219 I, 219 J, 219 K,
                    <br />
                    Ward No – 6, Meppadathil Building (Associated with Meppadathil House),
                    <br />
                    Velimukku (PO), Padikkal, Pin: 676317,
                    <br />
                    Malappuram District, Kerala, India
                  </address>
                </div>
              </div>
            </div>

            <div className="contact-cta-row">
              <a href="tel:+917025100020" className="pill-cta">
                <span>Call Now</span>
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
              <a href="mailto:trassociatesinternational@gmail.com" className="pill-cta pill-cta--outline">
                <span>Send Email</span>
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}

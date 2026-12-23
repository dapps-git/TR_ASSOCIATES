import React from "react";
import { TrLogo } from "./TrLogo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <defs>
            <linearGradient id="footerGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C88E1B" />
              <stop offset="50%" stopColor="#FFE082" />
              <stop offset="100%" stopColor="#D49617" />
            </linearGradient>
            <linearGradient id="footerNavyWave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0A2E73" />
              <stop offset="50%" stopColor="#082256" />
              <stop offset="100%" stopColor="#061945" />
            </linearGradient>
          </defs>
          <path
            className="footer-wave-layer footer-wave-layer--gold"
            d="M0,44 C320,94 620,12 960,54 C1180,82 1330,68 1440,42 L1440,120 L0,120 Z"
            fill="url(#footerGoldWave)"
          />
          <path
            className="footer-wave-layer footer-wave-layer--navy"
            d="M0,54 C320,104 620,22 960,64 C1180,92 1330,78 1440,52 L1440,120 L0,120 Z"
            fill="url(#footerNavyWave)"
          />
        </svg>
      </div>

      <div className="footer-body">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <TrLogo className="brand-logo brand-logo--footer" withWhiteBg />
              <div>
                <strong className="footer-title">TR ASSOCIATES</strong>
                <span className="footer-tagline">Your Trusted Partner for Global Opportunities</span>
              </div>
            </div>
            <p className="footer-summary">
              Expert international consultancy in HR Recruitment, Tours &amp; Travels, Study Abroad, Document
              Attestation, Visa Documentation Services, and Travel Medical Insurance.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About Us</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#destinations">Destinations</a>
              </li>
              <li>
                <a href="#contact">Contact Us</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li>
                <a href="#services">HR Consultancy</a>
              </li>
              <li>
                <a href="#services">Tours &amp; Travels</a>
              </li>
              <li>
                <a href="#services">Study Abroad</a>
              </li>
              <li>
                <a href="#services">Document Attestation</a>
              </li>
              <li>
                <a href="#services">Visa Documentation Services</a>
              </li>
              <li>
                <a href="#services">Travel Medical Insurance</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Reach Us</h4>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+917025100020">+91 7025100020</a>
              </li>
              <li>
                <a href="tel:+917025100021">+91 7025100021</a>
              </li>
              <li>
                <a href="mailto:trassociatesinternational@gmail.com">trassociatesinternational@gmail.com</a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/tAwNkSLgpyJPDcqLA?g_st=aw" target="_blank" rel="noopener noreferrer">
                  Meppadathil Building, Velimukku (PO), Padikkal, Kerala 676317
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} TR Associates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


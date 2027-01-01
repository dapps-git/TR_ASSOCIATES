import React from "react";
import { TrLogo } from "./TrLogo";

const MARQUEE_ITEMS = [1, 2, 3, 4];

export function Footer() {
  return (
    <>
      <a href="/#contact" className="marquee-banner" aria-label="Get in touch with TR Associates">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={item}>
                  <span className="marquee-eyebrow">GET IN TOUCH</span>
                  <span className="marquee-title">Let&apos;s Talk</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </a>

      <footer className="site-footer">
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
              Leading HR Consultancy specializing in recruitment and workforce solutions, alongside Tours &amp;
              Travels, Education Guidance, Document Attestation, Visa Documentation, and Travel Medical Insurance.
            </p>
            <div className="footer-social-links" aria-label="Social Media">
              <a
                href="https://www.instagram.com/associates.tr/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon-btn"
                aria-label="Instagram @associates.tr"
                title="Instagram @associates.tr"
              >
                <img src="/images/instagram-icon.png" alt="Instagram" className="floating-social-img floating-social-img--insta" />
              </a>
              <a
                href="https://wa.me/917025100020"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon-btn"
                aria-label="WhatsApp +91 7025100020"
                title="WhatsApp +91 7025100020"
              >
                <img src="/images/whatsapp-icon.png" alt="WhatsApp" className="floating-social-img floating-social-img--whatsapp" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/#home">Home</a>
              </li>
              <li>
                <a href="/#about">About Us</a>
              </li>
              <li>
                <a href="/#services">Services</a>
              </li>
              <li>
                <a href="/#destinations">Destinations</a>
              </li>
              <li>
                <a href="/#contact">Contact Us</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li>
                <a href="/services#hr-consultancy">HR Consultancy</a>
              </li>
              <li>
                <a href="/services#tours-travels">Tours &amp; Travels</a>
              </li>
              <li>
                <a href="/services#education-guidance">Education Guidance</a>
              </li>
              <li>
                <a href="/services#document-attestation">Document Attestation</a>
              </li>
              <li>
                <a href="/services#document-attestation">Visa Documentation Services</a>
              </li>
              <li>
                <a href="/services#tours-travels">Travel Medical Insurance</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Reach Us</h4>
            <ul>
              <li>
                <a href="tel:+917025100020">+91 7025100020</a>
              </li>
              <li>
                <a href="tel:+917025100021">+91 7025100021</a>
              </li>
              <li>
                <a href="tel:+917025100024">+91 7025100024</a>
              </li>
              <li>
                <a href="tel:04942400725">0494 2400725</a>
              </li>
              <li>
                <a href="mailto:trassociatesinternational@gmail.com">trassociatesinternational@gmail.com</a>
              </li>
              <li>
                <a href="https://maps.app.goo.gl/tAwNkSLgpyJPDcqLA?g_st=aw" target="_blank" rel="noopener noreferrer">
                  Meppadathil Building, Velimukku (PO), Padikkal, Malappuram District, Kerala 676317
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} TR Associates. All rights reserved.</p>
          <p>Padikkal, Velimukku, Malappuram District &middot; Kerala, India</p>
        </div>
      </footer>
    </>
  );
}

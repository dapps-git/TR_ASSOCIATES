"use client";

import React, { useEffect, useState } from "react";
import { TrLogo } from "./TrLogo";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "services", label: "Services", href: "#services", hasDropdown: true },
  { id: "destinations", label: "Destinations", href: "#destinations" },
  { id: "contact", label: "Contact Us", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`} id="top">
        <div className="container header-inner">
          <a href="#home" className="brand" aria-label="TR Associates Home">
            <TrLogo />
          </a>

          <span className="brand-divider" aria-hidden="true" />

          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                if (item.hasDropdown) {
                  return (
                    <li key={item.id} className="nav-dropdown">
                      <a href={item.href} className={`nav-link ${isActive ? "is-active" : ""}`}>
                        {item.label}
                        <svg className="chevron-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M4 6L8 10L12 6"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                      <div className="dropdown-menu">
                        <a href="#services">HR Consultancy</a>
                        <a href="#services">Tours &amp; Travels</a>
                        <a href="#services">Study Abroad</a>
                        <a href="#services">Document Attestation</a>
                        <a href="#services">Visa Documentation Services</a>
                        <a href="#services">Travel Medical Insurance</a>
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <a href={item.href} className={`nav-link ${isActive ? "is-active" : ""}`}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              className="mobile-toggle"
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <div
        className={`mobile-backdrop ${mobileOpen ? "is-open" : ""}`}
        onClick={closeMobile}
        aria-hidden={!mobileOpen}
      />
      <aside className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`} id="mobile-drawer" aria-hidden={!mobileOpen}>
        <div className="mobile-drawer-header">
          <span className="brand-name">TR ASSOCIATES</span>
          <button className="mobile-close" type="button" aria-label="Close menu" onClick={closeMobile}>
            &times;
          </button>
        </div>
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeSection === item.id ? "is-active" : ""}`}
                  onClick={closeMobile}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="btn btn-primary mobile-cta" onClick={closeMobile}>
          <span>Get in Touch</span>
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
      </aside>
    </>
  );
}


import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="section">
        <div className="container" style={{ textAlign: "center", padding: "64px 0" }}>
          <span className="section-eyebrow">404 — PAGE NOT FOUND</span>
          <h1 className="section-title" style={{ marginBottom: "18px" }}>
            We Could Not Find That Page
          </h1>
          <p className="about-text" style={{ maxWidth: "520px", margin: "0 auto 28px" }}>
            The page you are looking for may have been moved or does not exist. Return to the home page to explore TR
            Associates services.
          </p>
          <Link href="/" className="pill-cta">
            <span>Back to Home</span>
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
      </main>
      <Footer />
    </>
  );
}


"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { TrustSection } from "@/components/TrustSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle Floating Background Light Effects */}
      <div className="ambient-lights" aria-hidden="true">
        <span className="light-orb light-orb--1" />
        <span className="light-orb light-orb--2" />
        <span className="light-orb light-orb--3" />
      </div>

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <DestinationsSection />
        <TrustSection />
        <ContactSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}


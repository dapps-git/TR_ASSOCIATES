"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TrustSection } from "@/components/TrustSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed-logo-watermark" aria-hidden="true">
        <img src="/images/tr-logo.png" alt="" />
      </div>

      <Navbar />

      <main className="page-main">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TrustSection />
        <ContactSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}

"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import IntroAnimation from "@/components/IntroAnimation";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatsAppButton from "@/components/WhatsAppButton";

// Lazy load below-the-fold sections
const AboutSection = dynamic(() => import("@/components/AboutSection"));
const CTABanner = dynamic(() => import("@/components/CTABanner"));
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const TeamSection = dynamic(() => import("@/components/TeamSection"));
const StatsSection = dynamic(() => import("@/components/StatsSection"));
const TestimonialsSection = dynamic(() => import("@/components/TestimonialsSection"));
const ClientsSection = dynamic(() => import("@/components/ClientsSection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <IntroAnimation />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CTABanner />
        <ServicesSection />
        <TeamSection />
        <StatsSection />
        <TestimonialsSection />
        <ClientsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

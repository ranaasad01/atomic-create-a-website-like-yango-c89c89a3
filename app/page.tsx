export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import ServiceCategories from "@/components/ServiceCategories";
import HowItWorks from "@/components/HowItWorks";
import FareEstimator from "@/components/FareEstimator";
import CityCoverage from "@/components/CityCoverage";
import SafetyHighlights from "@/components/SafetyHighlights";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import DriverCTASection from "@/components/DriverCTASection";
import AppDownloadSection from "@/components/AppDownloadSection";

export const metadata: Metadata = {
  title: "Yango — Your City, Your Way",
  description:
    "Fast, safe, and affordable rides at your fingertips. Book a ride, order food, or send packages with Yango — available 24/7 across 30+ cities.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiceCategories />
      <HowItWorks />
      <FareEstimator />
      <CityCoverage />
      <SafetyHighlights />
      <TestimonialsCarousel />
      <DriverCTASection />
      <AppDownloadSection />
    </>
  );
}

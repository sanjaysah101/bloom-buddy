"use client";
import { HeroSection } from "../components/HeroSection";
import { StatsSection } from "../components/StatsSection";
import { FeaturesSection } from "../components/FeaturesSection";
import { ReportSection } from "../components/ReportSection";
import { EducationSection } from "../components/EducationSection";
import { Footer } from "react-day-picker";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <ReportSection />
      <EducationSection />
      <Footer />
    </main>
  );
}

import type { Metadata } from "next";
import HeroSection from "@/components/sections/home/HeroSection";
import StatsBar from "@/components/sections/home/StatsBar";
import SymptomsQuizTeaser from "@/components/sections/home/SymptomsQuizTeaser";
import HowItWorksSection from "@/components/sections/home/HowItWorksSection";
import WhatYouGetSection from "@/components/sections/home/WhatYouGetSection";
import PricingSnapshotSection from "@/components/sections/home/PricingSnapshotSection";
import TrustBarSection from "@/components/sections/home/TrustBarSection";
import TestimonialsSection from "@/components/sections/home/TestimonialsSection";
import FAQSection from "@/components/sections/home/FAQSection";
import FinalCTASection from "@/components/sections/home/FinalCTASection";

export const metadata: Metadata = {
  title: "ClarityMind ADHD — Psychiatrist-led ADHD Assessments Australia",
  description:
    "Get a comprehensive ADHD assessment from an AHPRA-registered psychiatrist via telehealth, anywhere in Australia. From $56/week with Zip or $2,000 upfront. Medicare rebate available.",
  openGraph: {
    title: "ClarityMind ADHD — Get Clarity. Finally.",
    description:
      "Psychiatrist-led ADHD assessments. 100% telehealth. Results in 2–3 weeks. From $56/week with Zip.",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <SymptomsQuizTeaser />
      <HowItWorksSection />
      <WhatYouGetSection />
      <TrustBarSection />
      <PricingSnapshotSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}

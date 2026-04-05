import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BOOKING_URL, QUIZ_URL, PRICING } from "@/lib/constants";
import UrgencyBadge from "@/components/shared/UrgencyBadge";

export default function FinalCTASection() {
  return (
    <section className="section-padding bg-gradient-hero">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <UrgencyBadge className="mb-6 mx-auto" />
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-5 leading-tight">
          Stop wondering.
          <br />
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #3bcc7a, #8ec5a5)" }}>
            Start knowing.
          </span>
        </h2>
        <p className="text-sage-200 text-lg mb-8 max-w-xl mx-auto">
          A comprehensive ADHD assessment could change how you understand yourself — and how you move through the world. From ${PRICING.zipWeekly}/week with Zip.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href={BOOKING_URL} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
            Book Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href={QUIZ_URL} className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all text-base">
            Take Free Quiz First
          </Link>
        </div>
        <p className="text-sage-400 text-xs mt-6">
          No obligation. No GP referral needed. Total via Zip: $2,912 (52 × $56/week). Subject to Zip approval.
        </p>
      </div>
    </section>
  );
}

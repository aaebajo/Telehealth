import Link from "next/link";
import { ArrowRight, CheckCircle, Shield } from "lucide-react";
import { BOOKING_URL, QUIZ_URL, PRICING } from "@/lib/constants";

const trustPoints = [
  "Psychiatrist-reviewed",
  "AHPRA registered",
  "100% telehealth",
  "Results in 2–3 weeks",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero min-h-[92vh] flex items-center">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-sage-400/10 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-[350px] h-[350px] rounded-full bg-sage-300/10 blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-sage-600/5 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          {/* Pre-headline badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-cta animate-pulse" />
            <span className="text-cream-100 text-sm font-medium">Australia-wide ADHD Assessment</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] mb-5">
            Finally understand
            <br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #3bcc7a, #8ec5a5)" }}>
              why your brain
            </span>
            <br />
            works differently.
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-sage-200 leading-relaxed mb-8 max-w-xl">
            A comprehensive ADHD assessment by an AHPRA-registered psychiatrist — not a GP guess. Get clarity, a diagnosis, and a treatment plan that actually fits your life.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              href={BOOKING_URL}
              className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 text-base font-bold rounded-full"
            >
              Book Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={QUIZ_URL}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-base font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all"
            >
              Take Free Quiz
            </Link>
          </div>

          {/* Pricing hook */}
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="bg-white/10 border border-white/20 rounded-2xl px-4 py-3">
              <p className="text-xs text-sage-300 font-medium mb-0.5">Pay upfront</p>
              <p className="text-white font-black text-xl">${PRICING.upfront.toLocaleString()}</p>
            </div>
            <div className="text-sage-400 font-medium text-sm">or</div>
            <div className="bg-brand-cta/20 border border-brand-cta/40 rounded-2xl px-4 py-3">
              <p className="text-xs text-sage-300 font-medium mb-0.5">Pay with Zip</p>
              <p className="text-brand-cta font-black text-xl">${PRICING.zipWeekly}/week</p>
            </div>
            <p className="text-xs text-sage-400 max-w-[160px] leading-tight">
              Medicare rebate available. Subject to eligibility.
            </p>
          </div>

          {/* Trust points */}
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {trustPoints.map((p) => (
              <div key={p} className="flex items-center gap-1.5 text-sm text-sage-200">
                <CheckCircle className="w-4 h-4 text-brand-cta" />
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

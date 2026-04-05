import Link from "next/link";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import TestimonialCard from "@/components/shared/TestimonialCard";
import DisclaimerBlock from "@/components/shared/DisclaimerBlock";
import UrgencyBadge from "@/components/shared/UrgencyBadge";
import { testimonials } from "@/data/testimonials";
import { landingFaq } from "@/data/faq";
import { BOOKING_URL, PRICING } from "@/lib/constants";

const painPoints = [
  { icon: "💼", title: "Career stalling", desc: "Missed deadlines, lost jobs, passed over for promotions — while watching others with the same skills succeed." },
  { icon: "💰", title: "Financial chaos", desc: "Impulsive spending, forgotten bills, disorganised finances. ADHD costs Australians thousands per year untreated." },
  { icon: "💔", title: "Relationship strain", desc: "Forgetting important dates, zoning out in conversations, snapping from overwhelm — it's exhausting for you and those around you." },
  { icon: "🧠", title: "Mental exhaustion", desc: "Constantly compensating, masking, and working three times as hard just to keep up. You're not lazy. You're tired." },
];

export default function StartPage() {
  return (
    <div className="bg-sage-950 text-white">
      {/* ── HERO ── */}
      <section className="relative overflow-hidden py-20 px-4 text-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-brand-cta/5 blur-3xl" />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <UrgencyBadge className="mb-6 mx-auto" />
          <h1 className="text-4xl sm:text-6xl font-black leading-[1.05] mb-5">
            Get your ADHD assessment
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #3bcc7a, #8ec5a5)" }}>
              from ${PRICING.zipWeekly}/week.
            </span>
          </h1>
          <p className="text-sage-200 text-xl mb-3 leading-relaxed">
            No upfront cost. No waitlists. Psychiatrist-led. Australia-wide.
          </p>
          <p className="text-sage-400 text-sm mb-8">
            Total $2,912 via Zip (52 × $56/week) · Subject to Zip approval
          </p>

          <Link
            href={`${BOOKING_URL}?plan=zip&source=zip-ad`}
            className="btn-cta-glow inline-flex items-center gap-2 px-10 py-5 rounded-full font-black text-lg mb-4"
          >
            Start Now — $0 Today
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-sage-300">
            {["Psychiatrist-led", "AHPRA Registered", "Results in 2–3 weeks", "100% telehealth"].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-brand-cta" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF STRIP ── */}
      <section className="py-8 px-4 bg-sage-900 border-y border-sage-800">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <p className="text-3xl font-black text-white">1,200+</p>
              <p className="text-sm text-sage-400">Australians assessed</p>
            </div>
            <div>
              <div className="flex justify-center items-center gap-1 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-3xl font-black text-white">4.9</p>
              <p className="text-sm text-sage-400">Average rating</p>
            </div>
            <div>
              <p className="text-3xl font-black text-white">2–3wks</p>
              <p className="text-sm text-sage-400">Time to results</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PAIN POINTS ── */}
      <section className="py-16 px-4 bg-sage-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-3">
              Undiagnosed ADHD is expensive.
            </h2>
            <p className="text-sage-300 text-lg">Not just financially. It costs you in ways you might not even realise.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {painPoints.map((p) => (
              <div key={p.title} className="glass-sage rounded-2xl p-5 flex gap-4">
                <span className="text-2xl flex-shrink-0">{p.icon}</span>
                <div>
                  <h3 className="font-bold text-white mb-1">{p.title}</h3>
                  <p className="text-sage-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href={`${BOOKING_URL}?plan=zip&source=zip-ad`} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
              Get Answers — ${PRICING.zipWeekly}/week <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 px-4 bg-sage-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-white mb-3">How it works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { n: "1", title: "Book with Zip", desc: "Select Zip at checkout. Apply in 3 minutes. Pay $0 today." },
              { n: "2", title: "Meet your psychiatrist", desc: "60–90 minute video consultation from anywhere in Australia." },
              { n: "3", title: "Get your report", desc: "Diagnosis, treatment plan, and written report within 2–3 weeks." },
            ].map(s => (
              <div key={s.n} className="bg-sage-800 rounded-2xl p-5 text-center">
                <div className="w-10 h-10 rounded-full bg-brand-cta/20 border border-brand-cta/40 text-brand-cta font-black text-lg flex items-center justify-center mx-auto mb-3">{s.n}</div>
                <h3 className="font-bold text-white mb-1.5">{s.title}</h3>
                <p className="text-sage-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 px-4 bg-sage-950">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-white">Real stories. Real results.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials.slice(0, 3).map(t => (
              <div key={t.id} className="bg-sage-900 rounded-2xl p-5">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sage-200 text-sm leading-relaxed italic mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: t.avatarColor }}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    {t.location && <p className="text-xs text-sage-500">{t.location}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-sage-600 text-center mt-4">* Names and identifying details changed to protect patient privacy.</p>
        </div>
      </section>

      {/* ── ZIP PRICING BREAKDOWN ── */}
      <section className="py-16 px-4 bg-sage-900">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black text-white mb-2">The full breakdown</h2>
          </div>
          <div className="bg-sage-800 rounded-3xl p-6 mb-5">
            <div className="flex flex-col gap-3 text-sm mb-5">
              {[
                { label: "Weekly payment", value: `$${PRICING.zipWeekly}`, highlight: true },
                { label: "Number of repayments", value: "52 weeks" },
                { label: "Total repayment (Zip)", value: `$${PRICING.zipTotal.toLocaleString()}` },
                { label: "Upfront alternative", value: `$${PRICING.upfront.toLocaleString()}` },
              ].map(r => (
                <div key={r.label} className={`flex justify-between items-center py-2 ${r.highlight ? "border-y border-sage-700" : ""}`}>
                  <span className="text-sage-400">{r.label}</span>
                  <span className={`font-bold ${r.highlight ? "text-brand-cta text-lg" : "text-white"}`}>{r.value}</span>
                </div>
              ))}
            </div>
            <DisclaimerBlock
              text="Subject to Zip credit assessment and approval. Zip Co Limited ABN 38 609 341 301, ACL 441878. Fees and T&Cs apply."
              className="bg-sage-900/50 border-sage-700"
              compact
            />
          </div>

          <Link href={`${BOOKING_URL}?plan=zip&source=zip-ad`} className="btn-cta-glow w-full flex items-center justify-center gap-2 py-5 rounded-2xl font-black text-lg">
            Book Now — Pay ${PRICING.zipWeekly}/week
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-xs text-sage-500 text-center mt-3">$0 upfront today · Zip approval required · All assessments identical</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-14 px-4 bg-sage-950">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-black text-white text-center mb-7">Common questions</h2>
          <div className="flex flex-col gap-2">
            {landingFaq.map((f, i) => (
              <details key={i} className="bg-sage-900 rounded-2xl border border-sage-800 group">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer text-sm font-semibold text-sage-100 list-none">
                  {f.question}
                  <span className="text-sage-500 group-open:rotate-180 transition-transform text-base">↓</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-sage-400 leading-relaxed border-t border-sage-800 pt-3">
                  {f.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-16 px-4 text-center" style={{ background: "linear-gradient(135deg, #0e2118, #1a3b29)" }}>
        <UrgencyBadge className="mb-5 mx-auto" />
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
          Stop wondering. <span className="text-brand-cta">Start knowing.</span>
        </h2>
        <p className="text-sage-300 text-lg mb-7">
          ${PRICING.zipWeekly}/week. No upfront cost. Full psychiatrist assessment.
        </p>
        <Link href={`${BOOKING_URL}?plan=zip&source=zip-ad`} className="btn-cta-glow inline-flex items-center gap-2 px-10 py-5 rounded-full font-black text-lg">
          Book Now — ${PRICING.zipWeekly}/week
          <ArrowRight className="w-5 h-5" />
        </Link>
        <p className="text-xs text-sage-500 mt-4">Total $2,912 via Zip · Subject to approval · T&Cs apply</p>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import PricingCard from "@/components/shared/PricingCard";
import DisclaimerBlock from "@/components/shared/DisclaimerBlock";
import Accordion from "@/components/ui/Accordion";
import { pricingTiers, subscriptionTiers } from "@/data/pricing";
import { pricingFaq } from "@/data/faq";
import { BOOKING_URL, PRICING } from "@/lib/constants";

export const metadata: Metadata = {
  title: "ADHD Assessment Pricing — Upfront & Zip Payment Options",
  description: "Transparent ADHD assessment pricing. $2,000 upfront or $56/week with Zip (total $2,912). Medicare rebate available for eligible patients.",
};

const included = [
  "Intake & clinical history forms",
  "Standardised ADHD rating scales",
  "60–90 min psychiatrist consultation (video)",
  "AHPRA-registered psychiatrist review",
  "Comprehensive written assessment report",
  "Formal diagnosis letter (if applicable)",
  "Personalised treatment plan",
  "Medicare claim guidance",
  "Referral letters",
  "Results follow-up consultation (30 min)",
];

export default function PricingPage() {
  return (
    <div className="bg-cream-100">
      {/* Hero */}
      <section className="bg-gradient-hero py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-white/15 text-cream-200 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">Transparent pricing</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Pay how it works for you.</h1>
          <p className="text-sage-200 text-lg">Same thorough psychiatrist assessment. Your choice of payment.</p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            {pricingTiers.map((tier) => <PricingCard key={tier.id} tier={tier} />)}
          </div>

          <DisclaimerBlock
            text="Zip: Total repayment $2,912 (52 × $56/week). Zip Co Limited ABN 38 609 341 301, Australian Credit Licence 441878. Subject to credit assessment. Fees and T&Cs apply. Medicare: rebate requires GP Mental Health Care Plan referral and individual eligibility — discuss with your GP. Assessment does not guarantee any specific clinical outcome."
          />
        </div>
      </section>

      {/* What's included */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-sage-950 mb-3">Everything included — no surprises</h2>
            <p className="text-sage-600">Both payment options include the complete assessment package.</p>
          </div>
          <div className="bg-cream-100 rounded-3xl border border-cream-200 p-6">
            <div className="grid sm:grid-cols-2 gap-2.5">
              {included.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-brand-cta flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-sage-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-cream-300 mt-4 pt-4">
              <p className="text-xs text-sage-500 flex items-start gap-2">
                <X className="w-4 h-4 text-sage-300 flex-shrink-0 mt-0.5" />
                <span>Not included: medication prescriptions (dispensed by pharmacy at PBS/RPBS pricing). Medication is prescribed at your treating psychiatrist&apos;s clinical discretion.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Zip works */}
      <section className="section-padding bg-sage-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black mb-3">How Zip works</h2>
            <p className="text-sage-300">Apply in minutes. Pay over 52 weeks.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {[
              { step: "1", title: "Book your assessment", desc: "Select Zip as your payment method during checkout." },
              { step: "2", title: "Apply for Zip", desc: "Quick credit application — takes 2–3 minutes. Subject to approval." },
              { step: "3", title: "Pay $56/week", desc: "52 weekly repayments of $56. Total: $2,912." },
            ].map((s) => (
              <div key={s.step} className="glass-sage rounded-2xl p-5 text-center">
                <div className="w-10 h-10 rounded-full bg-brand-cta/20 border border-brand-cta/40 text-brand-cta font-black text-lg flex items-center justify-center mx-auto mb-3">{s.step}</div>
                <h3 className="font-bold text-white mb-1.5">{s.title}</h3>
                <p className="text-sage-400 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <DisclaimerBlock
            text={`Total repayment via Zip is $${PRICING.zipTotal.toLocaleString()} (52 × $${PRICING.zipWeekly}/week). Zip is a credit product provided by Zip Co Limited ABN 38 609 341 301, Australian Credit Licence 441878. Subject to credit assessment and approval. Fees, charges and T&Cs apply. Visit zip.co for full terms.`}
            className="bg-white/5 border-white/10"
          />
        </div>
      </section>

      {/* Ongoing care */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-3">Post-diagnosis</span>
            <h2 className="text-3xl font-black text-sage-950 mb-3">Ongoing care subscription</h2>
            <p className="text-sage-600 max-w-xl mx-auto">After your assessment, continue your care with a monthly telehealth plan. Available from ${PRICING.subscriptionMin}/month.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {subscriptionTiers.map((t) => <PricingCard key={t.id} tier={t} />)}
          </div>
          <p className="text-xs text-sage-400 text-center mt-4">Subscription available post-assessment. Cancel anytime. No lock-in contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-sage-950">Pricing questions</h2>
          </div>
          <Accordion items={pricingFaq} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-hero text-center px-4">
        <h2 className="text-3xl font-black text-white mb-4">Ready to book?</h2>
        <p className="text-sage-200 mb-6">No GP referral needed. Flexible payment.</p>
        <Link href={BOOKING_URL} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
          Book Assessment <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}

import PricingCard from "@/components/shared/PricingCard";
import { pricingTiers } from "@/data/pricing";
import Link from "next/link";
import DisclaimerBlock from "@/components/shared/DisclaimerBlock";

export default function PricingSnapshotSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            Transparent pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-sage-950 mb-4">
            Pay how it works for you
          </h2>
          <p className="text-sage-600 text-lg max-w-xl mx-auto">
            Same thorough assessment. Same psychiatrist. Your choice of payment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center mb-8">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>

        <DisclaimerBlock
          text="Total repayment via Zip is $2,912 (52 × $56/week). Zip is a credit product — subject to credit assessment and approval. T&Cs apply. Medicare rebate requires GP Mental Health Care Plan referral. Subject to eligibility."
          className="mb-6"
        />

        <div className="text-center">
          <Link href="/pricing" className="text-sm font-semibold text-sage-600 hover:text-sage-800 underline underline-offset-2">
            View full pricing breakdown →
          </Link>
        </div>
      </div>
    </section>
  );
}

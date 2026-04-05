import type { PricingTier } from "@/types/content";
import { PRICING } from "@/lib/constants";

export const pricingTiers: PricingTier[] = [
  {
    id: "upfront",
    name: "Pay Upfront",
    price: PRICING.upfront,
    badge: "Best Value",
    highlight: false,
    features: [
      "Comprehensive psychiatrist-led assessment",
      "60–90 minute clinical consultation",
      "AHPRA-registered psychiatrist review",
      "Written diagnostic report",
      "Formal diagnosis letter (if applicable)",
      "Personalised treatment plan",
      "Medicare rebate available (~$450 back)",
      "Results follow-up consultation",
      "Referral letters for GP & specialists",
    ],
    cta: "Book Now — Pay Upfront",
    ctaHref: "/booking?plan=upfront",
    disclaimer:
      "Medicare rebate subject to GP Mental Health Care Plan referral and individual eligibility. Consult your GP. Rebate amount may vary.",
  },
  {
    id: "zip",
    name: "Pay with Zip",
    price: `$${PRICING.zipWeekly}/week`,
    period: `Total $${PRICING.zipTotal.toLocaleString()} over 52 weeks`,
    badge: "Most Popular",
    highlight: true,
    features: [
      "Everything in Pay Upfront",
      "$0 upfront — pay nothing today",
      "52 weekly payments of $56",
      "Apply for Zip in under 3 minutes",
      "No hidden fees",
    ],
    cta: "Book Now — Pay with Zip",
    ctaHref: "/booking?plan=zip",
    disclaimer:
      "Total repayment $2,912 (52 × $56/week). Zip Pay is a credit product provided by Zip Co Limited ABN 38 609 341 301, Australian Credit Licence 441878. Subject to credit assessment and approval. Fees, charges and T&Cs apply. See zip.co for full terms.",
  },
];

export const subscriptionTiers: PricingTier[] = [
  {
    id: "essential",
    name: "Essential Care",
    price: PRICING.subscriptionMin,
    period: "per month",
    features: [
      "Monthly telehealth check-in",
      "Prescription management",
      "Secure messaging with your clinician",
      "Progress tracking",
    ],
    cta: "Get Started",
    ctaHref: "/booking",
  },
  {
    id: "comprehensive",
    name: "Comprehensive Care",
    price: PRICING.subscriptionMax,
    period: "per month",
    badge: "Recommended",
    highlight: true,
    features: [
      "Fortnightly telehealth consultations",
      "Prescription management",
      "Priority booking",
      "Secure messaging (unlimited)",
      "Progress tracking & reports",
      "Carer/family updates (optional)",
    ],
    cta: "Get Started",
    ctaHref: "/booking",
  },
];

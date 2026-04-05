export interface AdVariation {
  id: string;
  funnel: "zip" | "upfront";
  platform: "facebook" | "google" | "instagram";
  headline: string;
  body: string;
  cta: string;
  disclaimer: string;
}

export const adCopyVariations: AdVariation[] = [
  // ── Zip / $56/week Funnel ──────────────────────────────────────────────────
  {
    id: "zip-1-pain",
    funnel: "zip",
    platform: "facebook",
    headline: "Still can't focus? It might be ADHD.",
    body: "Struggling to finish tasks, remember things, or stay organised? You're not lazy — you might have ADHD. Get a psychiatrist-led assessment for just $56/week. No waitlists. Telehealth from home.",
    cta: "Check If You're Eligible",
    disclaimer: "Total $2,912 via Zip. Subject to Zip credit approval. T&Cs apply.",
  },
  {
    id: "zip-2-curiosity",
    funnel: "zip",
    platform: "instagram",
    headline: "Why does your brain work differently?",
    body: "Overthinking. Forgetting. Procrastinating. Feeling like everyone else has it together? It could be ADHD. Find out for $56/week — covered by a full psychiatrist assessment. Take our free quiz now.",
    cta: "Take the Free Quiz",
    disclaimer: "Total $2,912 via Zip. Subject to Zip credit approval. T&Cs apply.",
  },
  {
    id: "zip-3-social-proof",
    funnel: "zip",
    platform: "facebook",
    headline: "1,200+ Australians finally got answers.",
    body: "\"I spent 30 years thinking I was just disorganised. Turns out I have ADHD.\" — Sarah, 32, Sydney. Stop wondering. Start knowing. ADHD assessment from $56/week with Zip.",
    cta: "Start Your Assessment",
    disclaimer: "Total $2,912 via Zip. Subject to Zip credit approval. T&Cs apply.",
  },

  // ── Upfront / $2,000 Funnel ────────────────────────────────────────────────
  {
    id: "upfront-1-premium",
    funnel: "upfront",
    platform: "google",
    headline: "ADHD Assessment by Psychiatrists | Medicare Rebate Available",
    body: "Australia's most comprehensive adult ADHD assessment. Reviewed by AHPRA-registered psychiatrists. Written report, diagnosis, and treatment plan. Medicare rebate available. Book online today.",
    cta: "Book Your Assessment",
    disclaimer: "Medicare rebate subject to GP referral and individual eligibility.",
  },
  {
    id: "upfront-2-outcome",
    funnel: "upfront",
    platform: "facebook",
    headline: "Get a diagnosis you can trust.",
    body: "Not a questionnaire. Not a GP guess. A full psychiatrist-reviewed ADHD assessment — the gold standard. One assessment. A lifetime of clarity. Medicare rebate available for eligible patients.",
    cta: "Book Now",
    disclaimer: "Medicare rebate subject to eligibility. Assessment does not guarantee any specific diagnosis outcome.",
  },
  {
    id: "upfront-3-urgency",
    funnel: "upfront",
    platform: "google",
    headline: "Limited ADHD Assessment Slots | Book This Week",
    body: "Our psychiatrists have limited availability. Comprehensive ADHD assessments — telehealth, anywhere in Australia. Full written report, diagnosis, and treatment plan. From $2,000 (Medicare rebate available).",
    cta: "Check Availability Now",
    disclaimer: "Medicare rebate subject to GP referral and individual eligibility.",
  },
];

import { FileText, Heart, Pill, Users, Award, PhoneCall } from "lucide-react";

const deliverables = [
  {
    icon: FileText,
    title: "Comprehensive written report",
    description: "A full clinical assessment document you can share with your GP, employer, or NDIS coordinator.",
  },
  {
    icon: Award,
    title: "Formal diagnosis (if applicable)",
    description: "A diagnosis from an AHPRA-registered psychiatrist — the gold standard recognised across Australia.",
  },
  {
    icon: Heart,
    title: "Personalised treatment plan",
    description: "Strategies tailored to your specific ADHD profile — including lifestyle, behavioural, and where appropriate, medication options.",
  },
  {
    icon: Pill,
    title: "Medication guidance",
    description: "If medication is clinically indicated, your psychiatrist will discuss options. Prescribing decisions are made by your treating clinician.",
  },
  {
    icon: Users,
    title: "Referral letters",
    description: "Letters to your GP, specialists, or other health professionals as needed to coordinate your ongoing care.",
  },
  {
    icon: PhoneCall,
    title: "Results follow-up",
    description: "A dedicated call to walk through your results and answer every question — so you leave with clarity, not confusion.",
  },
];

export default function WhatYouGetSection() {
  return (
    <section className="section-padding bg-gradient-sage">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-white/15 text-cream-200 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            What&apos;s included
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Everything you need. Nothing you don&apos;t.
          </h2>
          <p className="text-sage-200 text-lg max-w-xl mx-auto">
            Your assessment fee covers the full journey — from intake to final report.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {deliverables.map((d) => (
            <div
              key={d.title}
              className="glass-sage rounded-2xl p-5 flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-cta/20 border border-brand-cta/30 flex items-center justify-center flex-shrink-0">
                <d.icon className="w-5 h-5 text-brand-cta" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm mb-1">{d.title}</h3>
                <p className="text-sage-300 text-xs leading-relaxed">{d.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

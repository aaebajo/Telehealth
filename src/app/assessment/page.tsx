import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileText, Users, ShieldCheck, CheckCircle } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import DoctorCard from "@/components/shared/DoctorCard";
import { assessmentFaq } from "@/data/faq";
import { BOOKING_URL } from "@/lib/constants";
import type { Doctor } from "@/types/content";

export const metadata: Metadata = {
  title: "ADHD Assessment Process — What to Expect",
  description: "Learn exactly what happens during your ADHD assessment with ClarityMind. Psychiatrist-reviewed, comprehensive, and delivered via telehealth.",
};

const processSteps = [
  { step: "01", title: "Intake & clinical forms", duration: "15–20 min", icon: FileText, description: "After booking, you'll complete a detailed intake questionnaire about your history, symptoms, education, and work life. This lets your psychiatrist prepare a highly personalised session." },
  { step: "02", title: "Standardised assessments", duration: "Online, before appointment", icon: CheckCircle, description: "You'll complete validated ADHD rating scales (such as the ASRS and Conners scales). These are the same tools used in leading hospitals across Australia." },
  { step: "03", title: "Psychiatrist consultation", duration: "60–90 minutes", icon: Users, description: "A thorough video consultation with your AHPRA-registered psychiatrist. They'll explore your childhood, relationships, work history, and current challenges in depth." },
  { step: "04", title: "Psychiatrist review & report", duration: "5–10 business days", icon: ShieldCheck, description: "Your psychiatrist reviews all evidence, writes a comprehensive clinical report, and formulates a diagnosis and treatment recommendation." },
  { step: "05", title: "Results consultation", duration: "30 minutes", icon: Clock, description: "A dedicated session to walk through your results, diagnosis, and treatment plan. You'll leave with clarity — and a clear path forward." },
];

const doctors: Doctor[] = [
  {
    id: "1", name: "Dr. Amelia Chen", initials: "AC", title: "Consultant Psychiatrist (MBBS, FRANZCP)",
    credentials: ["AHPRA Registered", "Fellow of RANZCP", "ADHD Special Interest Group member"],
    specialties: ["Adult ADHD", "Anxiety", "Combined presentations"],
    bio: "Dr. Chen brings 12 years of clinical experience assessing and treating adult ADHD. She specialises in complex presentations and is known for her empathetic, patient-centred approach.",
  },
  {
    id: "2", name: "Dr. Marcus Webb", initials: "MW", title: "Consultant Psychiatrist (MBBS, FRANZCP)",
    credentials: ["AHPRA Registered", "Fellow of RANZCP", "ADHD Research Advisory Board"],
    specialties: ["Adult ADHD", "Executive function", "Mood disorders"],
    bio: "Dr. Webb has conducted over 2,000 ADHD assessments across Australia. He is passionate about reducing diagnostic delays in adults who were missed in childhood.",
  },
];

export default function AssessmentPage() {
  return (
    <div className="bg-cream-100">
      {/* Hero */}
      <section className="bg-gradient-hero py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-white/15 text-cream-200 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">Assessment process</span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-5 leading-tight">
            What happens during your ADHD assessment?
          </h1>
          <p className="text-sage-200 text-lg max-w-2xl mx-auto mb-8">
            No shortcuts. No questionnaire-only assessments. A thorough, psychiatrist-led process that gives you answers you can trust.
          </p>
          <Link href={BOOKING_URL} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
            Book Assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Process timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-sage-950 mb-3">The 5-stage assessment process</h2>
            <p className="text-sage-600">Every step is designed to build a complete picture of how your brain works.</p>
          </div>
          <div className="flex flex-col gap-1">
            {processSteps.map((s, i) => (
              <div key={s.step} className="flex gap-5 group">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-gradient-sage flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                  {i < processSteps.length - 1 && <div className="w-0.5 flex-1 bg-sage-100 my-1 min-h-[2rem]" />}
                </div>
                <div className="pb-8">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-sage-400 uppercase">Step {s.step}</span>
                    <span className="text-xs bg-sage-50 border border-sage-100 text-sage-600 px-2 py-0.5 rounded-full">⏱ {s.duration}</span>
                  </div>
                  <h3 className="text-lg font-black text-sage-900 mb-1">{s.title}</h3>
                  <p className="text-sage-600 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you receive */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-sage-950 mb-3">What you receive</h2>
            <p className="text-sage-600">Your assessment fee covers everything below.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Comprehensive written report", desc: "A clinically detailed document you can share with GPs, employers, NDIS, or educational institutions." },
              { title: "Formal diagnosis letter", desc: "An official letter from your psychiatrist stating your assessment outcome — accepted across Australia." },
              { title: "Personalised treatment plan", desc: "Tailored recommendations including therapeutic strategies, lifestyle adjustments, and medication options where applicable." },
              { title: "Medicare claim support", desc: "Guidance on submitting your Medicare rebate claim, where eligible, through your GP's Mental Health Care Plan." },
              { title: "Referral letters", desc: "Letters to any treating professionals needed — GP, psychologist, occupational therapist, NDIS coordinator." },
              { title: "Results consultation", desc: "A dedicated 30-minute video call to walk through everything and answer your questions." },
            ].map((d) => (
              <div key={d.title} className="bg-white rounded-2xl p-5 border border-sage-100 shadow-card flex gap-3">
                <CheckCircle className="w-5 h-5 text-brand-cta flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sage-900 text-sm mb-1">{d.title}</p>
                  <p className="text-xs text-sage-600 leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-sage-950 mb-3">Meet your psychiatrists</h2>
            <p className="text-sage-600">AHPRA-registered. FRANZCP Fellows. Specialists in adult ADHD.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mb-4">
            {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
          </div>
          <p className="text-xs text-sage-400 text-center">Assessment clinician assigned based on availability and specialisation. All clinicians are AHPRA-registered.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-sage-950 mb-2">Assessment questions</h2>
          </div>
          <Accordion items={assessmentFaq} />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-hero">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Ready to get started?</h2>
          <p className="text-sage-200 mb-7">Book your assessment today. No GP referral needed.</p>
          <Link href={BOOKING_URL} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
            Book Assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

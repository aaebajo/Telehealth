import { ClipboardList, Video, FileText, ArrowRight } from "lucide-react";
import Link from "next/link";
import { BOOKING_URL } from "@/lib/constants";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Take the free quiz",
    description:
      "Answer 7 quick questions about your symptoms and history. We'll tell you if you're likely eligible — before you spend a cent.",
    duration: "2 minutes",
  },
  {
    icon: Video,
    step: "02",
    title: "Your psychiatrist consultation",
    description:
      "Meet your AHPRA-registered psychiatrist via secure telehealth video. A thorough 60–90 minute deep-dive into your history, symptoms, and life patterns.",
    duration: "60–90 minutes",
  },
  {
    icon: FileText,
    step: "03",
    title: "Your report & treatment plan",
    description:
      "Receive a comprehensive written assessment report, formal diagnosis (if applicable), and a personalised treatment plan — all within 2–3 weeks.",
    duration: "2–3 weeks total",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            Simple process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-sage-950 mb-4">
            From wondering to knowing in 3 steps
          </h2>
          <p className="text-sage-600 text-lg max-w-xl mx-auto">
            We&apos;ve made getting an ADHD assessment as simple as possible — no GP referral needed to start.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {steps.map((step, i) => (
            <div key={step.step} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(100%-12px)] w-6 z-10">
                  <ArrowRight className="w-5 h-5 text-sage-300" />
                </div>
              )}
              <div className="bg-cream-100 rounded-3xl p-6 h-full border border-cream-200">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-sage flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-sage-400 uppercase tracking-wider">Step {step.step}</span>
                    <h3 className="font-black text-sage-900 text-lg leading-snug">{step.title}</h3>
                  </div>
                </div>
                <p className="text-sage-600 text-sm leading-relaxed mb-3">{step.description}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-500 bg-sage-50 px-2.5 py-1 rounded-full border border-sage-100">
                  ⏱ {step.duration}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href={BOOKING_URL} className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base">
            Book Your Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

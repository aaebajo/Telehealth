import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QUIZ_URL } from "@/lib/constants";

const symptoms = [
  { label: "Can't stop procrastinating", emoji: "⏰" },
  { label: "Brain jumps between thoughts", emoji: "💭" },
  { label: "Forget things constantly", emoji: "📋" },
  { label: "Feel restless or fidgety", emoji: "🌀" },
  { label: "Struggle to finish tasks", emoji: "🎯" },
  { label: "Impulsive decisions", emoji: "⚡" },
  { label: "Overwhelmed easily", emoji: "😔" },
  { label: "Hard to relax or switch off", emoji: "🔍" },
];

export default function SymptomsQuizTeaser() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            Free 2-minute check
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-sage-950 mb-4">
            Do any of these sound familiar?
          </h2>
          <p className="text-sage-600 text-lg max-w-xl mx-auto">
            These are common signs of undiagnosed ADHD in adults. You&apos;re not alone — and you don&apos;t have to keep wondering.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {symptoms.map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-2xl p-4 text-center shadow-card border border-sage-100 hover:border-sage-300 hover:shadow-card-hover transition-all cursor-default"
            >
              <div className="text-2xl mb-2">{s.emoji}</div>
              <p className="text-xs font-medium text-sage-700 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href={QUIZ_URL}
            className="btn-cta-glow inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold"
          >
            Take the Free Quiz — 2 minutes
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-sm text-sage-400 mt-3">No sign-up required. No obligation.</p>
        </div>
      </div>
    </section>
  );
}

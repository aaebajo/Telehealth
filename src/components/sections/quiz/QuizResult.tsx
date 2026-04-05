"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import type { QuizResult as QuizResultType } from "@/lib/quiz-logic";
import type { QuizAnswers } from "@/types/quiz";
import { BOOKING_URL } from "@/lib/constants";

interface Props {
  result: QuizResultType;
  answers: QuizAnswers;
}

export default function QuizResult({ result, answers }: Props) {
  const router = useRouter();
  const [countdown, setCountdown] = useState(result.eligible ? 5 : null);

  useEffect(() => {
    if (!result.eligible || countdown === null) return;
    if (countdown === 0) {
      router.push(`${BOOKING_URL}?source=quiz`);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => (c !== null ? c - 1 : null)), 1000);
    return () => clearTimeout(t);
  }, [countdown, result.eligible, router]);

  return (
    <div className="min-h-screen bg-gradient-cream flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        {result.eligible ? (
          <>
            <div className="w-16 h-16 rounded-full bg-brand-cta/20 border-2 border-brand-cta flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-brand-cta" />
            </div>
            <div className="inline-flex items-center gap-2 bg-brand-cta/10 border border-brand-cta/30 rounded-full px-4 py-1.5 mb-4">
              <span className="text-sm font-semibold text-sage-700">You appear eligible</span>
            </div>
            <h2 className="text-3xl font-black text-sage-950 mb-4">{result.headline}</h2>
            <p className="text-sage-600 text-base leading-relaxed mb-8">{result.subtext}</p>

            <div className="bg-white rounded-3xl p-6 border border-sage-100 shadow-card mb-6 text-left">
              <p className="text-sm font-bold text-sage-700 mb-3">Based on your answers:</p>
              <ul className="flex flex-col gap-2">
                {answers.symptoms && answers.symptoms.length > 0 && (
                  <li className="flex items-start gap-2 text-sm text-sage-600">
                    <CheckCircle className="w-4 h-4 text-sage-400 flex-shrink-0 mt-0.5" />
                    You reported {answers.symptoms.length} significant symptoms
                  </li>
                )}
                {answers.duration && (
                  <li className="flex items-start gap-2 text-sm text-sage-600">
                    <CheckCircle className="w-4 h-4 text-sage-400 flex-shrink-0 mt-0.5" />
                    Symptoms present for {answers.duration === "most-of-my-life" ? "most of your life" : answers.duration?.replace(/-/g, " ")}
                  </li>
                )}
                {answers.state && (
                  <li className="flex items-start gap-2 text-sm text-sage-600">
                    <CheckCircle className="w-4 h-4 text-sage-400 flex-shrink-0 mt-0.5" />
                    Telehealth available in {answers.state}
                  </li>
                )}
              </ul>
            </div>

            <Link
              href={`${BOOKING_URL}?source=quiz`}
              className="btn-cta-glow w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base mb-3"
            >
              Book Your Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>

            {countdown !== null && countdown > 0 && (
              <p className="text-xs text-sage-400">
                Taking you to booking in {countdown}s...
              </p>
            )}
            <p className="text-xs text-sage-400 mt-2">No obligation. Cancel anytime.</p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-200 flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8 text-amber-500" />
            </div>
            <h2 className="text-3xl font-black text-sage-950 mb-4">{result.headline}</h2>
            <p className="text-sage-600 text-base leading-relaxed mb-8">{result.subtext}</p>
            <Link
              href={BOOKING_URL}
              className="btn-cta-glow w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-base"
            >
              Book a Consultation Anyway
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-sage-400 mt-3">Our psychiatrists assess each person individually.</p>
          </>
        )}
      </div>
    </div>
  );
}

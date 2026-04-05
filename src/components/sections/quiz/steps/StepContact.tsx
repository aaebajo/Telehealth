"use client";

import { useState } from "react";
import type { QuizStep, QuizAnswers } from "@/types/quiz";
import { Lock } from "lucide-react";

interface StepProps {
  step: QuizStep;
  answers: QuizAnswers;
  onAnswer: (field: keyof QuizAnswers, value: string) => void;
}

export default function StepContact({ step, answers, onAnswer }: StepProps) {
  const [touched, setTouched] = useState(false);
  const email = answers.email ?? "";
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-black text-sage-950 mb-2">{step.title}</h2>
      {step.subtitle && <p className="text-sage-500 mb-8">{step.subtitle}</p>}

      <div className="mb-4">
        <label className="block text-sm font-semibold text-sage-700 mb-2">First name (optional)</label>
        <input
          type="text"
          placeholder="e.g. Sarah"
          value={answers.firstName ?? ""}
          onChange={(e) => onAnswer("firstName", e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-sage-200 bg-white text-sage-900 focus:border-brand-cta focus:outline-none text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-sage-700 mb-2">
          Email address <span className="text-red-400">*</span>
        </label>
        <input
          type="email"
          placeholder={step.inputPlaceholder ?? "your@email.com"}
          value={email}
          onChange={(e) => onAnswer("email", e.target.value)}
          onBlur={() => setTouched(true)}
          className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-sage-900 focus:outline-none text-sm transition-colors ${
            touched && !isValid
              ? "border-red-300 focus:border-red-400"
              : "border-sage-200 focus:border-brand-cta"
          }`}
        />
        {touched && !isValid && (
          <p className="text-xs text-red-500 mt-1.5">Please enter a valid email address</p>
        )}
      </div>

      <div className="flex items-center gap-2 mt-5 text-xs text-sage-400">
        <Lock className="w-3.5 h-3.5 flex-shrink-0" />
        <span>Your details are secure and never shared. See our <a href="/privacy" className="underline hover:text-sage-600">Privacy Policy</a>.</span>
      </div>
    </div>
  );
}

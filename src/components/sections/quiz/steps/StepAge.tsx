import type { QuizStep, QuizAnswers } from "@/types/quiz";

interface StepProps {
  step: QuizStep;
  answers: QuizAnswers;
  onAnswer: (field: keyof QuizAnswers, value: string) => void;
}

export default function StepAge({ step, answers, onAnswer }: StepProps) {
  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-black text-sage-950 mb-2">{step.title}</h2>
      {step.subtitle && <p className="text-sage-500 mb-8">{step.subtitle}</p>}
      <div className="grid grid-cols-2 gap-3">
        {step.options?.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer("age", opt.value)}
            className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all font-semibold text-sm ${
              answers.age === opt.value
                ? "border-brand-cta bg-brand-cta/10 text-sage-900"
                : "border-sage-200 bg-white text-sage-700 hover:border-sage-400 hover:bg-sage-50"
            }`}
          >
            {opt.emoji && <span className="text-xl">{opt.emoji}</span>}
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

import type { QuizStep, QuizAnswers } from "@/types/quiz";

interface StepProps {
  step: QuizStep;
  answers: QuizAnswers;
  onAnswer: (field: keyof QuizAnswers, value: string[]) => void;
}

export default function StepSymptoms({ step, answers, onAnswer }: StepProps) {
  const selected = answers.symptoms ?? [];

  const toggle = (value: string) => {
    const next = selected.includes(value) ? selected.filter((s) => s !== value) : [...selected, value];
    onAnswer("symptoms", next);
  };

  return (
    <div>
      <h2 className="text-2xl sm:text-3xl font-black text-sage-950 mb-2">{step.title}</h2>
      {step.subtitle && <p className="text-sage-500 mb-6">{step.subtitle}</p>}
      {selected.length > 0 && (
        <p className="text-xs text-sage-500 mb-4 font-medium">{selected.length} selected</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {step.options?.map((opt) => {
          const active = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => toggle(opt.value)}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all text-sm font-medium ${
                active
                  ? "border-brand-cta bg-brand-cta/10 text-sage-900"
                  : "border-sage-200 bg-white text-sage-700 hover:border-sage-400 hover:bg-sage-50"
              }`}
            >
              <span className="text-lg flex-shrink-0">{opt.emoji}</span>
              <span className="leading-snug">{opt.label}</span>
              {active && <span className="ml-auto text-brand-cta text-base">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

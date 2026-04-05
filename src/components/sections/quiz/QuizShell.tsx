"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useQuizState } from "@/hooks/useQuizState";
import { calculateQuizResult } from "@/lib/quiz-logic";
import { trackEvent } from "@/lib/analytics";
import ProgressBar from "@/components/ui/ProgressBar";
import { quizSteps } from "@/data/quiz-steps";
import { ChevronLeft } from "lucide-react";
import type { QuizAnswers } from "@/types/quiz";

// Step components
import StepAge from "./steps/StepAge";
import StepSymptoms from "./steps/StepSymptoms";
import StepDuration from "./steps/StepDuration";
import StepDiagnosis from "./steps/StepDiagnosis";
import StepLocation from "./steps/StepLocation";
import StepImpact from "./steps/StepImpact";
import StepContact from "./steps/StepContact";
import QuizResult from "./QuizResult";

const STEP_COMPONENTS = [StepAge, StepSymptoms, StepDuration, StepDiagnosis, StepLocation, StepImpact, StepContact];

export default function QuizShell() {
  const router = useRouter();
  const { state, setAnswer, next, back, complete, progress, TOTAL_STEPS } = useQuizState();

  useEffect(() => {
    if (state.step === 0) {
      trackEvent("quiz_start");
    }
  }, []);

  if (state.completed) {
    const result = calculateQuizResult(state.answers);
    return <QuizResult result={result} answers={state.answers} />;
  }

  const currentStep = quizSteps[state.step];
  const StepComponent = STEP_COMPONENTS[state.step];

  const handleAnswer = (field: keyof QuizAnswers, value: string | string[]) => {
    setAnswer(field, value);
  };

  const handleNext = async () => {
    // On last quiz step, submit lead and complete
    if (state.step === TOTAL_STEPS - 1) {
      if (state.answers.email) {
        try {
          await fetch("/api/quiz-submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: state.answers.email,
              firstName: state.answers.firstName,
              answers: state.answers,
              result: calculateQuizResult(state.answers),
            }),
          });
        } catch {}
        trackEvent("quiz_complete", { eligible: calculateQuizResult(state.answers).eligible });
      }
      complete();
    } else {
      next();
    }
  };

  const canProceed = () => {
    const step = currentStep;
    if (step.type === "multi") return (state.answers.symptoms?.length ?? 0) > 0;
    if (step.type === "input") return !!state.answers[step.id as keyof QuizAnswers];
    if (step.type === "select") return !!state.answers[step.id as keyof QuizAnswers];
    return !!state.answers[step.id as keyof QuizAnswers];
  };

  return (
    <div className="min-h-screen bg-gradient-cream flex flex-col">
      {/* Progress header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-sage-100 px-4 py-3 sticky top-0 z-10">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-sage-500">
              Question {state.step + 1} of {TOTAL_STEPS}
            </span>
            <span className="text-xs font-medium text-sage-500">{progress}%</span>
          </div>
          <ProgressBar value={progress} />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 flex flex-col justify-center px-4 py-10">
        <div className="max-w-lg mx-auto w-full">
          {StepComponent && (
            <StepComponent
              step={currentStep}
              answers={state.answers}
              onAnswer={handleAnswer}
            />
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-t border-sage-100 px-4 py-4 sticky bottom-0">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          {state.step > 0 && (
            <button
              onClick={back}
              className="flex items-center gap-1.5 text-sm font-medium text-sage-600 hover:text-sage-900 px-4 py-2.5 rounded-xl hover:bg-sage-50 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 btn-cta-glow px-6 py-3 rounded-2xl font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            {state.step === TOTAL_STEPS - 1 ? "See My Results →" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}

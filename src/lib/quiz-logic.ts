import type { QuizAnswers } from "@/types/quiz";

export interface QuizResult {
  eligible: boolean;
  score: number;
  headline: string;
  subtext: string;
  urgency: "high" | "medium" | "low";
}

export function calculateQuizResult(answers: QuizAnswers): QuizResult {
  let score = 0;

  // Age scoring (adults in prime working years score higher)
  if (answers.age === "25-34" || answers.age === "35-44") score += 2;
  else if (answers.age === "18-24" || answers.age === "45+") score += 1;

  // Symptom count
  const symptomCount = answers.symptoms?.length ?? 0;
  if (symptomCount >= 5) score += 4;
  else if (symptomCount >= 3) score += 3;
  else if (symptomCount >= 1) score += 1;

  // Duration
  if (answers.duration === "most-of-my-life") score += 3;
  else if (answers.duration === "5-plus-years") score += 2;
  else if (answers.duration === "1-5-years") score += 1;

  // Previous attempts
  if (answers.previousDiagnosis === "suspected-never-assessed") score += 2;
  else if (answers.previousDiagnosis === "partial-assessment") score += 2;
  else if (answers.previousDiagnosis === "no") score += 1;

  // Location (all Australian states eligible)
  if (answers.state) score += 1;

  // Impact
  if (answers.impact === "severely-impacting") score += 3;
  else if (answers.impact === "moderately-impacting") score += 2;
  else if (answers.impact === "mildly-impacting") score += 1;

  const eligible = score >= 5 && !!answers.state;

  if (score >= 10) {
    return {
      eligible,
      score,
      urgency: "high",
      headline: "Your symptoms strongly suggest ADHD may be present.",
      subtext:
        "Based on what you've shared, you're a strong candidate for a comprehensive ADHD assessment. Many people with your profile receive a formal assessment outcome that changes everything.",
    };
  } else if (score >= 6) {
    return {
      eligible,
      score,
      urgency: "medium",
      headline: "Your symptoms are consistent with ADHD patterns.",
      subtext:
        "The challenges you've described are common among adults with ADHD. A professional assessment will give you the clarity you need to move forward.",
    };
  } else {
    return {
      eligible,
      score,
      urgency: "low",
      headline: "An assessment can help clarify what's going on.",
      subtext:
        "While your profile shows some potential indicators, a proper assessment is the only way to know for certain. Our psychiatrists assess each person individually.",
    };
  }
}

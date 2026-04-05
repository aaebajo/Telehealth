export interface QuizAnswers {
  age?: string;
  symptoms?: string[];
  duration?: string;
  previousDiagnosis?: string;
  state?: string;
  impact?: string;
  email?: string;
  firstName?: string;
}

export interface QuizStep {
  id: string;
  title: string;
  subtitle?: string;
  type: "single" | "multi" | "select" | "input";
  options?: QuizOption[];
  inputPlaceholder?: string;
  inputType?: string;
}

export interface QuizOption {
  value: string;
  label: string;
  emoji?: string;
  description?: string;
}

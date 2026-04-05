"use client";

import { useReducer, useEffect } from "react";
import type { QuizAnswers } from "@/types/quiz";

interface QuizState {
  step: number;
  answers: QuizAnswers;
  completed: boolean;
}

type QuizAction =
  | { type: "ANSWER"; field: keyof QuizAnswers; value: string | string[] }
  | { type: "NEXT" }
  | { type: "BACK" }
  | { type: "COMPLETE" }
  | { type: "RESET" };

const TOTAL_STEPS = 7;
const STORAGE_KEY = "cm_quiz_state";

function reducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case "ANSWER":
      return { ...state, answers: { ...state.answers, [action.field]: action.value } };
    case "NEXT":
      return { ...state, step: Math.min(state.step + 1, TOTAL_STEPS - 1) };
    case "BACK":
      return { ...state, step: Math.max(state.step - 1, 0) };
    case "COMPLETE":
      return { ...state, completed: true };
    case "RESET":
      return { step: 0, answers: {}, completed: false };
    default:
      return state;
  }
}

const initialState: QuizState = { step: 0, answers: {}, completed: false };

export function useQuizState() {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    if (typeof window !== "undefined") {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved) as QuizState;
      } catch {}
    }
    return init;
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const setAnswer = (field: keyof QuizAnswers, value: string | string[]) =>
    dispatch({ type: "ANSWER", field, value });

  const next = () => dispatch({ type: "NEXT" });
  const back = () => dispatch({ type: "BACK" });
  const complete = () => dispatch({ type: "COMPLETE" });
  const reset = () => dispatch({ type: "RESET" });

  const progress = Math.round(((state.step + 1) / TOTAL_STEPS) * 100);

  return { state, setAnswer, next, back, complete, reset, progress, TOTAL_STEPS };
}

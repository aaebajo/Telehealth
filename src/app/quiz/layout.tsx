import type { Metadata } from "next";
import Link from "next/link";
import { Brain } from "lucide-react";

export const metadata: Metadata = {
  title: "Free ADHD Eligibility Quiz — 2 Minutes",
  description: "Find out in 2 minutes if you may be eligible for an ADHD assessment. No sign-up required.",
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-white border-b border-sage-100 px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-sage flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sage-900 text-sm">
            Clarity<span className="text-sage-500">Mind</span>
          </span>
        </Link>
        <Link href="/" className="text-xs text-sage-400 hover:text-sage-600 transition-colors">
          Exit quiz
        </Link>
      </div>
      {children}
    </div>
  );
}

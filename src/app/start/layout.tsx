import type { Metadata } from "next";
import Link from "next/link";
import { Brain } from "lucide-react";

export const metadata: Metadata = {
  title: "ADHD Assessment from $56/Week | ClarityMind ADHD",
  description: "Get a psychiatrist-led ADHD assessment for $56/week via Zip. No upfront cost. Australia-wide telehealth. Results in 2–3 weeks. Subject to Zip approval. Total $2,912.",
  robots: { index: true, follow: false }, // don't canonicalise ad landing page
};

export default function StartLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal nav */}
      <header className="bg-sage-950 border-b border-sage-800 px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sage-700 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-cream-100 text-sm">
            Clarity<span className="text-sage-300">Mind</span>
          </span>
        </Link>
        <Link href="/" className="text-xs text-sage-500 hover:text-sage-300 transition-colors">
          Back to site
        </Link>
      </header>
      <main className="flex-1">{children}</main>
      {/* Compliance footer only */}
      <footer className="bg-sage-950 border-t border-sage-800 py-6 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-sage-600 leading-relaxed max-w-2xl mx-auto">
            Zip is a credit product provided by Zip Co Limited ABN 38 609 341 301, Australian Credit Licence 441878. Total repayment $2,912 (52 × $56/week). Subject to credit assessment and approval. Fees, charges and T&Cs apply. See zip.co. ClarityMind ADHD does not guarantee any specific clinical outcome. AHPRA-registered clinicians. ABN: 12 345 678 901.
          </p>
        </div>
      </footer>
    </div>
  );
}

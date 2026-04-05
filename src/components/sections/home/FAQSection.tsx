import Accordion from "@/components/ui/Accordion";
import { homeFaq } from "@/data/faq";
import Link from "next/link";

export default function FAQSection() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            Common questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-sage-950 mb-4">
            You probably have questions.
          </h2>
          <p className="text-sage-600 text-lg">We&apos;ve answered the most common ones here.</p>
        </div>
        <Accordion items={homeFaq} />
        <div className="text-center mt-8">
          <p className="text-sage-500 text-sm">
            Still have questions?{" "}
            <Link href="/contact" className="text-sage-700 font-semibold hover:text-sage-900 underline underline-offset-2">
              Contact our team
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

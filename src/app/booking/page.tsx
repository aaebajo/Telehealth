import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/sections/booking/BookingForm";
import UrgencyBadge from "@/components/shared/UrgencyBadge";
import { Shield, Lock, CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Book Your ADHD Assessment",
  description: "Book a comprehensive ADHD assessment with an AHPRA-registered psychiatrist. Telehealth, anywhere in Australia.",
};

export default function BookingPage() {
  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Minimal hero */}
      <div className="bg-white border-b border-sage-100 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <UrgencyBadge className="mb-3 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-black text-sage-950 mb-2">
            Book your ADHD assessment
          </h1>
          <p className="text-sage-500 text-base">
            Secure your spot with an AHPRA-registered psychiatrist. No GP referral needed.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 mt-4">
            {[
              { icon: Shield, label: "Psychiatrist-led" },
              { icon: Lock, label: "Secure & private" },
              { icon: CreditCard, label: "Flexible payment" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-sage-500">
                <Icon className="w-3.5 h-3.5 text-sage-400" /> {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <Suspense fallback={<div className="flex items-center justify-center py-20 text-sage-400">Loading...</div>}>
        <BookingForm />
      </Suspense>
    </div>
  );
}

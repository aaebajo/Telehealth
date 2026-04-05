"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { trackEvent } from "@/lib/analytics";
import { Lock, CreditCard, Banknote } from "lucide-react";
import { PRICING } from "@/lib/constants";
import BookingCalendar from "./BookingCalendar";
import type { BookingFormData } from "@/types/booking";

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:30 AM", "1:00 PM", "2:30 PM", "3:00 PM",
];

const STEPS = ["Select time", "Your details", "Confirm"];

export default function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");

  const [currentStep, setCurrentStep] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<Partial<BookingFormData>>({
    paymentMethod: planParam === "zip" ? "zip" : "upfront",
  });

  const update = (field: keyof BookingFormData, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const canProceedStep0 = selectedDate && selectedTime;
  const canProceedStep1 = form.firstName && form.lastName && form.email && form.phone;

  const handleSubmit = async () => {
    setSubmitting(true);
    trackEvent("booking_complete", { plan: form.paymentMethod });
    try {
      await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, selectedDate, selectedTime }),
      });
    } catch {}
    router.push(`/confirmation?name=${encodeURIComponent(form.firstName ?? "")}&date=${encodeURIComponent(selectedDate ?? "")}&time=${encodeURIComponent(selectedTime ?? "")}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${
              i === currentStep
                ? "bg-sage-700 text-white"
                : i < currentStep
                ? "bg-brand-cta/20 text-sage-700"
                : "bg-sage-100 text-sage-400"
            }`}>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold ${
                i === currentStep ? "bg-white text-sage-700" : i < currentStep ? "bg-brand-cta text-white" : "bg-sage-200 text-sage-500"
              }`}>{i < currentStep ? "✓" : i + 1}</span>
              <span className="hidden sm:inline">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className="w-6 h-px bg-sage-200" />}
          </div>
        ))}
      </div>

      {/* Step 0: Pick time */}
      {currentStep === 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-black text-sage-900 mb-4">Select a date</h2>
            <BookingCalendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          </div>
          <div>
            <h2 className="text-xl font-black text-sage-900 mb-4">
              {selectedDate ? `Available times` : "Select a date first"}
            </h2>
            {selectedDate && (
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all ${
                      selectedTime === t
                        ? "border-sage-700 bg-sage-700 text-white"
                        : "border-sage-200 bg-white text-sage-700 hover:border-sage-400"
                    }`}
                  >{t}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 1: Details */}
      {currentStep === 1 && (
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-black text-sage-900 mb-6">Your details</h2>
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-sage-600 mb-1.5">First name *</label>
                <input value={form.firstName ?? ""} onChange={e => update("firstName", e.target.value)} placeholder="Sarah" className="w-full px-3 py-2.5 rounded-xl border border-sage-200 text-sm focus:border-sage-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-sage-600 mb-1.5">Last name *</label>
                <input value={form.lastName ?? ""} onChange={e => update("lastName", e.target.value)} placeholder="Johnson" className="w-full px-3 py-2.5 rounded-xl border border-sage-200 text-sm focus:border-sage-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-sage-600 mb-1.5">Email address *</label>
              <input type="email" value={form.email ?? ""} onChange={e => update("email", e.target.value)} placeholder="sarah@email.com" className="w-full px-3 py-2.5 rounded-xl border border-sage-200 text-sm focus:border-sage-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-sage-600 mb-1.5">Phone number *</label>
              <input type="tel" value={form.phone ?? ""} onChange={e => update("phone", e.target.value)} placeholder="04XX XXX XXX" className="w-full px-3 py-2.5 rounded-xl border border-sage-200 text-sm focus:border-sage-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-sage-600 mb-1.5">Medicare number (optional)</label>
              <input value={form.medicareNumber ?? ""} onChange={e => update("medicareNumber", e.target.value)} placeholder="For rebate processing" className="w-full px-3 py-2.5 rounded-xl border border-sage-200 text-sm focus:border-sage-500 focus:outline-none" />
            </div>

            {/* Payment choice */}
            <div>
              <label className="block text-xs font-semibold text-sage-600 mb-2">Payment method</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => update("paymentMethod", "upfront")}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold transition-all ${form.paymentMethod === "upfront" ? "border-sage-700 bg-sage-50 text-sage-900" : "border-sage-200 text-sage-600"}`}
                >
                  <Banknote className="w-4 h-4" /> ${PRICING.upfront.toLocaleString()} upfront
                </button>
                <button
                  onClick={() => update("paymentMethod", "zip")}
                  className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-semibold transition-all ${form.paymentMethod === "zip" ? "border-brand-cta bg-brand-cta/10 text-sage-900" : "border-sage-200 text-sage-600"}`}
                >
                  <CreditCard className="w-4 h-4" /> ${PRICING.zipWeekly}/week Zip
                </button>
              </div>
              {form.paymentMethod === "zip" && (
                <p className="text-xs text-sage-400 mt-1.5">Total $2,912. Subject to Zip credit approval. T&Cs apply.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Confirm */}
      {currentStep === 2 && (
        <div className="max-w-md mx-auto">
          <h2 className="text-xl font-black text-sage-900 mb-6">Confirm your booking</h2>
          <div className="bg-white rounded-2xl border border-sage-100 shadow-card p-5 mb-6">
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between"><span className="text-sage-500">Date</span><span className="font-semibold text-sage-900">{selectedDate}</span></div>
              <div className="flex justify-between"><span className="text-sage-500">Time</span><span className="font-semibold text-sage-900">{selectedTime} AEST</span></div>
              <div className="flex justify-between"><span className="text-sage-500">Patient</span><span className="font-semibold text-sage-900">{form.firstName} {form.lastName}</span></div>
              <div className="flex justify-between"><span className="text-sage-500">Payment</span><span className="font-semibold text-sage-900">{form.paymentMethod === "zip" ? `$${PRICING.zipWeekly}/week via Zip` : `$${PRICING.upfront.toLocaleString()} upfront`}</span></div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-sage-400 mb-5">
            <Lock className="w-3.5 h-3.5 flex-shrink-0" />
            <span>Your booking is secure and encrypted. You will receive a confirmation email.</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="btn-cta-glow w-full py-4 rounded-2xl font-bold text-base disabled:opacity-60"
          >
            {submitting ? "Confirming..." : "Confirm Booking →"}
          </button>
          <p className="text-xs text-sage-400 text-center mt-3">
            This is a preliminary booking. Our team will confirm via email within 1 business hour.
          </p>
        </div>
      )}

      {/* Step nav */}
      <div className="flex gap-3 mt-8 justify-center">
        {currentStep > 0 && (
          <button onClick={() => setCurrentStep(s => s - 1)} className="px-6 py-3 rounded-xl border border-sage-200 text-sm font-semibold text-sage-700 hover:bg-sage-50 transition-all">
            ← Back
          </button>
        )}
        {currentStep < 2 && (
          <button
            onClick={() => {
              if (currentStep === 0) trackEvent("booking_start", { step: 1 });
              setCurrentStep(s => s + 1);
            }}
            disabled={(currentStep === 0 && !canProceedStep0) || (currentStep === 1 && !canProceedStep1)}
            className="btn-cta-glow px-8 py-3 rounded-xl font-bold text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Continue →
          </button>
        )}
      </div>
    </div>
  );
}

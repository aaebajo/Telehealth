"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { CheckCircle, Mail, Clock, Video, FileText, Calendar, Share2 } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

const nextSteps = [
  { icon: Mail, time: "Within 1 hour", title: "Check your email", desc: "You'll receive a booking confirmation with all the details, a calendar invite, and a link to your secure patient portal." },
  { icon: FileText, time: "24–48 hours before", title: "Complete your intake forms", desc: "Fill in your clinical history forms online. The more detail you provide, the better prepared your psychiatrist will be." },
  { icon: Clock, time: "1 hour before", title: "Prepare your notes", desc: "Jot down specific examples of how your symptoms affect your daily life — work, relationships, finances, routines." },
  { icon: Video, time: "At appointment time", title: "Join your video call", desc: "Click the link in your confirmation email. Find a quiet, private space. Have water nearby — it's a thorough session." },
];

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const date = searchParams.get("date") ? decodeURIComponent(searchParams.get("date")!) : null;
  const time = searchParams.get("time") ? decodeURIComponent(searchParams.get("time")!) : null;

  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-hero py-16 px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-brand-cta/30 border-2 border-brand-cta flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-brand-cta" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
          {name ? `You're booked, ${name}! 🎉` : "You're booked! 🎉"}
        </h1>
        <p className="text-sage-200 text-lg max-w-md mx-auto">
          Your ADHD assessment is confirmed. A confirmation email is on its way.
        </p>
        {(date || time) && (
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-5 py-3 mt-5">
            <Calendar className="w-4 h-4 text-brand-cta" />
            <span className="text-white font-semibold text-sm">
              {[date, time].filter(Boolean).join(" at ")} AEST
            </span>
          </div>
        )}
      </section>

      {/* Next steps */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-black text-sage-950 mb-8 text-center">What happens next</h2>
          <div className="flex flex-col gap-1">
            {nextSteps.map((s, i) => (
              <div key={s.title} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 border border-sage-100 flex items-center justify-center flex-shrink-0">
                    <s.icon className="w-5 h-5 text-sage-600" />
                  </div>
                  {i < nextSteps.length - 1 && <div className="w-0.5 flex-1 bg-sage-100 my-1 min-h-[2rem]" />}
                </div>
                <div className="pb-7">
                  <span className="text-xs font-bold text-brand-cta uppercase tracking-wide">{s.time}</span>
                  <h3 className="font-black text-sage-900 text-base mb-1">{s.title}</h3>
                  <p className="text-sage-600 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prepare checklist */}
      <section className="section-padding bg-cream-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-sage-100 shadow-card p-6">
            <h2 className="text-xl font-black text-sage-950 mb-4">How to prepare</h2>
            <ul className="flex flex-col gap-3">
              {[
                "Think about your childhood — school reports, report card comments, feedback from teachers or parents",
                "Note examples of how symptoms affect your work performance and relationships",
                "List any previous mental health assessments, diagnoses, or treatments",
                "Bring or note any current medications",
                "Test your camera and microphone before the call",
                "Find a quiet, private space where you won't be interrupted",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-sage-700">
                  <CheckCircle className="w-4 h-4 text-sage-400 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Referral */}
      <section className="py-12 bg-white border-t border-sage-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center mx-auto mb-3">
            <Share2 className="w-5 h-5 text-sage-600" />
          </div>
          <h2 className="text-xl font-black text-sage-950 mb-2">Know someone who might benefit?</h2>
          <p className="text-sage-600 text-sm mb-4">
            ADHD is highly heritable. If you suspect a friend or family member might have ADHD, share {SITE_NAME} with them.
          </p>
          <Link href="/" className="text-sm font-semibold text-sage-600 hover:text-sage-800 underline underline-offset-2">
            Share {SITE_NAME} →
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-cream-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-sage-200 border-t-sage-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sage-500">Loading your confirmation...</p>
        </div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}

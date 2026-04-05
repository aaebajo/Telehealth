import Link from "next/link";
import { Brain, Phone, Mail, MapPin } from "lucide-react";
import { SITE_NAME, PHONE, EMAIL, ABN } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-sage-950 text-cream-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-sage-700 flex items-center justify-center">
                <Brain className="w-4.5 h-4.5 text-cream-100" strokeWidth={2} />
              </div>
              <span className="font-bold text-cream-100 text-lg">
                Clarity<span className="text-sage-300">Mind</span>
              </span>
            </div>
            <p className="text-sm text-sage-300 leading-relaxed max-w-[220px]">
              Psychiatrist-led ADHD assessments delivered via telehealth, anywhere in Australia.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-sm text-sage-300 hover:text-cream-100 transition-colors">
                <Phone className="w-3.5 h-3.5" /> {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-sm text-sage-300 hover:text-cream-100 transition-colors">
                <Mail className="w-3.5 h-3.5" /> {EMAIL}
              </a>
              <span className="flex items-center gap-2 text-sm text-sage-400">
                <MapPin className="w-3.5 h-3.5" /> Australia-wide telehealth
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-cream-100 uppercase tracking-wider mb-4">Services</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/assessment", label: "ADHD Assessment" },
                { href: "/pricing", label: "Pricing" },
                { href: "/quiz", label: "Free Eligibility Quiz" },
                { href: "/booking", label: "Book Appointment" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-sage-300 hover:text-cream-100 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-cream-100 uppercase tracking-wider mb-4">Company</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/about", label: "About Us" },
                { href: "/team", label: "Our Clinicians" },
                { href: "/blog", label: "Resources" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-sage-300 hover:text-cream-100 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-cream-100 uppercase tracking-wider mb-4">Legal</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: "/privacy", label: "Privacy Policy" },
                { href: "/terms", label: "Terms of Service" },
                { href: "/disclaimer", label: "Medical Disclaimer" },
                { href: "/accessibility", label: "Accessibility" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-sage-300 hover:text-cream-100 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Compliance bar */}
        <div className="mt-12 pt-6 border-t border-sage-800">
          <p className="text-xs text-sage-500 leading-relaxed mb-3">
            <strong className="text-sage-400">Important:</strong> {SITE_NAME} provides assessment services. We do not guarantee any specific clinical outcome. All assessments are conducted by AHPRA-registered psychiatrists. This website is not a substitute for professional medical advice. If you are experiencing a mental health emergency, please call Lifeline on <strong>13 11 14</strong> or 000.
          </p>
          <p className="text-xs text-sage-500 leading-relaxed mb-3">
            Zip Pay is a credit product provided by Zip Co Limited ABN 38 609 341 301, Australian Credit Licence 441878. The total amount repayable via Zip is $2,912 (52 × $56/week). Subject to credit assessment and approval. Fees and charges apply. See zip.co for full T&Cs. Medicare rebates are subject to GP referral and individual eligibility.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-sage-600">
            <span>ABN: {ABN}</span>
            <span>© {new Date().getFullYear()} {SITE_NAME} Pty Ltd. All rights reserved.</span>
            <span>AHPRA-registered practitioners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

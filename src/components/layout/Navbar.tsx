"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Brain } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { SITE_NAME, BOOKING_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/assessment", label: "Assessment" },
  { href: "/pricing", label: "Pricing" },
  { href: "/quiz", label: "Free Quiz" },
];

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream-100/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(46,112,76,0.12)]"
          : "bg-cream-100/80 backdrop-blur-sm"
      )}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-sage flex items-center justify-center">
            <Brain className="w-4.5 h-4.5 text-white" strokeWidth={2} />
          </div>
          <span className="font-bold text-sage-900 text-lg leading-none">
            Clarity<span className="text-sage-500">Mind</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sage-800 hover:text-sage-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href={BOOKING_URL}
            className="btn-cta-glow inline-flex items-center px-5 py-2.5 text-sm font-bold rounded-full"
          >
            Book Assessment
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-sage-700 hover:bg-sage-50 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cream-100 border-t border-sage-100 px-4 pb-4 pt-2 flex flex-col gap-3 animate-slide-up">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-sage-800 py-2 border-b border-sage-100/60"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={BOOKING_URL}
            onClick={() => setMobileOpen(false)}
            className="btn-cta-glow inline-flex items-center justify-center px-5 py-3 text-sm font-bold rounded-full mt-1"
          >
            Book Assessment
          </Link>
        </div>
      )}
    </header>
  );
}

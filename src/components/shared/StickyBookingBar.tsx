"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BOOKING_URL, PRICING } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function StickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300",
        visible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="bg-sage-950/95 backdrop-blur-md border-t border-sage-800 px-4 py-3 flex items-center gap-3 safe-area-pb">
        <div className="flex-1 min-w-0">
          <p className="text-white text-xs font-semibold leading-tight">ADHD Assessment</p>
          <p className="text-sage-300 text-xs">From ${PRICING.zipWeekly}/week or ${PRICING.upfront.toLocaleString()} upfront</p>
        </div>
        <Link
          href={BOOKING_URL}
          className="btn-cta-glow flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}

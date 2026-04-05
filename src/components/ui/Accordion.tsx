"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FAQ } from "@/types/content";

interface AccordionProps {
  items: FAQ[];
  className?: string;
}

export default function Accordion({ items, className }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {items.map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-sage-100 overflow-hidden shadow-card"
        >
          <button
            className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-sage-50/50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="font-semibold text-sage-900 text-sm sm:text-base">
              {item.question}
            </span>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-sage-500 flex-shrink-0 transition-transform duration-200",
                open === i && "rotate-180"
              )}
            />
          </button>
          {open === i && (
            <div className="px-5 pb-4 pt-0 text-sm text-sage-700 leading-relaxed border-t border-sage-50">
              <div className="pt-3">{item.answer}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

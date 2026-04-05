"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
}

// Deterministic mock availability: available weekdays, some full
function getAvailability(year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const available: Record<number, boolean> = {};
  // Seed: make ~60% of weekdays available, exclude some for urgency
  const fullDays = new Set([3, 7, 14, 17, 22]); // always "full" for urgency effect
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    if (dow === 0 || dow === 6) { available[d] = false; continue; } // weekends off
    available[d] = !fullDays.has(d);
  }
  return available;
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function BookingCalendar({ selectedDate, onSelectDate }: Props) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const availability = getAvailability(viewYear, viewMonth);
  const firstDow = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isPast = (day: number) => new Date(viewYear, viewMonth, day) < today;

  return (
    <div className="bg-white rounded-2xl border border-sage-100 shadow-card p-4">
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-sage-50 transition-colors">
          <ChevronLeft className="w-4 h-4 text-sage-600" />
        </button>
        <h3 className="font-bold text-sage-900 text-sm">{MONTHS[viewMonth]} {viewYear}</h3>
        <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-sage-50 transition-colors">
          <ChevronRight className="w-4 h-4 text-sage-600" />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS.map(d => (
          <div key={d} className="text-center text-xs font-semibold text-sage-400 py-1">{d}</div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {Array.from({ length: firstDow }).map((_, i) => <div key={`empty-${i}`} />)}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const avail = availability[day];
          const past = isPast(day);
          const selected = selectedDate === dateStr;
          return (
            <button
              key={day}
              disabled={!avail || past}
              onClick={() => onSelectDate(dateStr)}
              title={!avail && !past ? "Fully booked" : undefined}
              className={cn(
                "aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all",
                selected && "bg-sage-700 text-white shadow-md",
                !selected && avail && !past && "hover:bg-sage-100 text-sage-800 cursor-pointer",
                (!avail || past) && "text-sage-300 cursor-default",
                !avail && !past && "line-through opacity-50"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-sage-50">
        <div className="flex items-center gap-1.5 text-xs text-sage-500">
          <div className="w-3 h-3 rounded-sm bg-sage-700" /> Selected
        </div>
        <div className="flex items-center gap-1.5 text-xs text-sage-500">
          <div className="w-3 h-3 rounded-sm bg-sage-100 border border-sage-200" /> Available
        </div>
        <div className="flex items-center gap-1.5 text-xs text-sage-400">
          <div className="w-3 h-3 rounded-sm bg-sage-50 border border-sage-100" /> Unavailable
        </div>
      </div>
    </div>
  );
}

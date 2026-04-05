import { Flame } from "lucide-react";
import { URGENCY_SLOTS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface UrgencyBadgeProps {
  className?: string;
  slots?: number;
}

export default function UrgencyBadge({ className, slots = URGENCY_SLOTS }: UrgencyBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-100",
        className
      )}
    >
      <Flame className="w-3.5 h-3.5 animate-pulse" />
      Only {slots} spots left this week
    </div>
  );
}

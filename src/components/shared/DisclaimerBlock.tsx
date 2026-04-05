import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface DisclaimerBlockProps {
  text: string;
  className?: string;
  compact?: boolean;
}

export default function DisclaimerBlock({ text, className, compact }: DisclaimerBlockProps) {
  return (
    <div
      className={cn(
        "flex gap-2.5 rounded-xl bg-cream-200/60 border border-cream-300",
        compact ? "p-3" : "p-4",
        className
      )}
    >
      <AlertCircle className="w-4 h-4 text-sage-500 flex-shrink-0 mt-0.5" />
      <p className={cn("text-sage-600 leading-relaxed", compact ? "text-xs" : "text-sm")}>
        {text}
      </p>
    </div>
  );
}

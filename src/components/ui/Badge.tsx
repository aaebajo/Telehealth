import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sage" | "cream" | "glow" | "outline" | "warning";
  className?: string;
}

const variants = {
  sage:    "bg-sage-100 text-sage-700 border border-sage-200",
  cream:   "bg-cream-200 text-sage-800 border border-cream-300",
  glow:    "bg-brand-cta/10 text-sage-700 border border-brand-cta/30",
  outline: "border border-sage-300 text-sage-700 bg-transparent",
  warning: "bg-amber-50 text-amber-700 border border-amber-200",
};

export default function Badge({ children, variant = "sage", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

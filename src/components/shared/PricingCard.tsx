import { Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/types/content";
import Badge from "@/components/ui/Badge";

interface PricingCardProps {
  tier: PricingTier;
}

export default function PricingCard({ tier }: PricingCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl p-7 flex flex-col gap-5 relative border transition-all duration-300",
        tier.highlight
          ? "bg-gradient-sage text-white border-sage-600 shadow-[0_8px_40px_rgba(30,60,40,0.3)] scale-105"
          : "bg-white border-sage-100 shadow-card hover:shadow-card-hover"
      )}
    >
      {tier.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span
            className={cn(
              "px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
              tier.highlight
                ? "bg-brand-cta text-sage-950 shadow-glow-cta"
                : "bg-sage-700 text-white"
            )}
          >
            {tier.badge}
          </span>
        </div>
      )}

      <div>
        <p className={cn("text-sm font-medium mb-1", tier.highlight ? "text-sage-200" : "text-sage-500")}>
          {tier.name}
        </p>
        <div className="flex items-end gap-2">
          <span className={cn("text-4xl font-black", tier.highlight ? "text-white" : "text-sage-900")}>
            {typeof tier.price === "number" ? `$${tier.price.toLocaleString()}` : tier.price}
          </span>
          {tier.period && (
            <span className={cn("text-sm mb-1", tier.highlight ? "text-sage-300" : "text-sage-500")}>
              {tier.period}
            </span>
          )}
        </div>
      </div>

      <ul className="flex flex-col gap-2.5 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <Check
              className={cn(
                "w-4 h-4 mt-0.5 flex-shrink-0",
                tier.highlight ? "text-brand-cta" : "text-sage-500"
              )}
            />
            <span className={cn("text-sm", tier.highlight ? "text-sage-100" : "text-sage-700")}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href={tier.ctaHref}
        className={cn(
          "w-full text-center py-3.5 rounded-2xl font-bold text-sm transition-all duration-200",
          tier.highlight
            ? "btn-cta-glow"
            : "bg-sage-50 hover:bg-sage-100 text-sage-800 border border-sage-200"
        )}
      >
        {tier.cta}
      </Link>

      {tier.disclaimer && (
        <p className={cn("text-xs leading-relaxed", tier.highlight ? "text-sage-400" : "text-sage-400")}>
          * {tier.disclaimer}
        </p>
      )}
    </div>
  );
}

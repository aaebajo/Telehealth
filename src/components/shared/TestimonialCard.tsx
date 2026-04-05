import { Star } from "lucide-react";
import type { Testimonial } from "@/types/content";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-card border border-sage-100 flex flex-col gap-4 h-full">
      <div className="flex items-center gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-sage-800 text-sm leading-relaxed flex-1 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-sage-50">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ backgroundColor: testimonial.avatarColor }}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-sage-900">{testimonial.name}</p>
          {testimonial.location && (
            <p className="text-xs text-sage-500">{testimonial.location}</p>
          )}
        </div>
      </div>
    </div>
  );
}

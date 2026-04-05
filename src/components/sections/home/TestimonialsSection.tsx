import TestimonialCard from "@/components/shared/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function TestimonialsSection() {
  const featured = testimonials.slice(0, 3);
  return (
    <section className="section-padding bg-cream-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-sage-100 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
            Patient stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-sage-950 mb-4">
            Real people. Real clarity.
          </h2>
          <p className="text-sage-600 text-lg max-w-xl mx-auto">
            Thousands of Australians have stopped wondering and started knowing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        <p className="text-xs text-sage-400 text-center mt-6">
          * Names and identifying details changed to protect patient privacy. Testimonials reflect individual experiences and do not guarantee the same outcome.
        </p>
      </div>
    </section>
  );
}

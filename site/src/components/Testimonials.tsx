import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900">
        What Our Clients Say
      </h2>

      {/* Mobile: horizontal scroll | lg+: 3-col grid */}
      <div className="max-w-6xl mx-auto">
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none lg:pb-0">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 flex-shrink-0 w-[85vw] snap-center sm:w-[85vw] lg:w-auto"
            >
              <Quote className="w-8 h-8 text-gray-300 mb-4" />
              <p className="text-gray-700 leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

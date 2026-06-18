import { Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function TestimonialsSection() {
  useRevealOnScroll();

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            data-reveal
            className="text-primary uppercase tracking-wider text-sm font-semibold mb-3 font-body"
          >
            {siteContent.testimonials.overline}
          </p>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text max-w-3xl mx-auto font-heading"
            style={{ letterSpacing: '-0.02em' }}
          >
            {siteContent.testimonials.heading}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              data-reveal
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-secondary text-secondary"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-text-muted leading-relaxed mb-6 font-body">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-text font-heading">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-muted font-body">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div
          data-reveal
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <p className="text-4xl font-bold text-primary mb-2 font-heading">
              ৫০০০+
            </p>
            <p className="text-text-muted font-body">সন্তুষ্ট রোগী</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2 font-heading">
              ৯৮%
            </p>
            <p className="text-text-muted font-body">সফলতার হার</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2 font-heading">
              ২০+
            </p>
            <p className="text-text-muted font-body">বিশেষজ্ঞ ডাক্তার</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2 font-heading">
              ১৫+
            </p>
            <p className="text-text-muted font-body">বছরের অভিজ্ঞতা</p>
          </div>
        </div>
      </div>
    </section>
  );
}

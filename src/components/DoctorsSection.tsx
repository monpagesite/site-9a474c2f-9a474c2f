import { Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function DoctorsSection() {
  useRevealOnScroll();

  return (
    <section id="doctors" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <p
            data-reveal
            className="text-primary uppercase tracking-wider text-sm font-semibold mb-3 font-body"
          >
            {siteContent.doctors.overline}
          </p>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 font-heading"
            style={{ letterSpacing: '-0.02em' }}
          >
            {siteContent.doctors.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted leading-relaxed font-body"
          >
            {siteContent.doctors.description}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteContent.doctors.members.map((doctor, index) => (
            <div
              key={index}
              data-reveal
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Doctor Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Doctor Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-text mb-1 font-heading">
                  {doctor.name}
                </h3>
                <p className="text-primary font-semibold text-sm mb-2 font-body">
                  {doctor.specialty}
                </p>
                <p className="text-text-muted text-sm mb-2 font-body">
                  {doctor.degree}
                </p>
                <div className="flex items-center gap-2 text-text-muted text-sm mt-3 pt-3 border-t border-border">
                  <Award size={16} className="text-secondary" />
                  <span className="font-body">{doctor.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Below Doctors */}
        <div data-reveal className="text-center mt-12">
          <p className="text-text-muted mb-4 font-body">
            আরও বিশেষজ্ঞদের সাথে পরিচিত হতে চান?
          </p>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            অ্যাপয়েন্টমেন্ট বুক করুন
          </button>
        </div>
      </div>
    </section>
  );
}

import { Shield, Clock, Wallet, MapPin, Smartphone, Users } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function WhyUsSection() {
  useRevealOnScroll();

  const iconMap = {
    Shield,
    Clock,
    Wallet,
    MapPin,
    Smartphone,
    Users,
  };

  return (
    <section id="why-us" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            data-reveal
            className="text-primary uppercase tracking-wider text-sm font-semibold mb-3 font-body"
          >
            {siteContent.whyUs.overline}
          </p>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text max-w-3xl mx-auto font-heading"
            style={{ letterSpacing: '-0.02em' }}
          >
            {siteContent.whyUs.heading}
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.whyUs.features.map((feature, index) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="group p-8 rounded-2xl border-2 border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 bg-white"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-primary" size={28} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-text mb-3 font-heading">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed font-body">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div
          data-reveal
          className="mt-16 bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              আজই আপনার স্বাস্থ্য পরীক্ষা শুরু করুন
            </h3>
            <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto font-body">
              অভিজ্ঞ ডাক্তার এবং আধুনিক সুবিধা সহ সম্পূর্ণ স্বাস্থ্য সেবা পান। আপনার পরিবারের জন্য সেরা চিকিৎসা নিশ্চিত করুন।
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-white/95 transition-all shadow-xl hover:scale-105"
            >
              বিনামূল্যে পরামর্শ নিন
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Calendar, ArrowRight, Users, Stethoscope, Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function HeroSection() {
  useRevealOnScroll();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const iconMap = {
    Users,
    Stethoscope,
    Award,
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-20 md:pb-32 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at center, #FAF8F5 0%, #F0EBE3 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Content - Left Column (60%) */}
          <div className="md:col-span-7">
            {/* Badge */}
            <div
              data-reveal
              className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 font-body"
            >
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="text-5xl md:text-7xl font-bold text-text leading-tight mb-6 font-heading"
              style={{ letterSpacing: '-0.02em' }}
            >
              {siteContent.hero.headline.part1}
              <span
                className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              >
                {siteContent.hero.headline.highlight}
              </span>
              {siteContent.hero.headline.part2}
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="text-lg md:text-xl text-text-muted mb-8 max-w-xl leading-relaxed font-body"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTAs */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-4 mb-8"
            >
              <button
                onClick={() => scrollToSection('#contact')}
                className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <Calendar size={20} />
                {siteContent.hero.primaryCTA}
              </button>
              <button
                onClick={() => scrollToSection('#services')}
                className="flex items-center justify-center gap-2 border-2 border-primary text-primary px-8 py-4 rounded-full font-medium hover:bg-primary/5 transition-all"
              >
                {siteContent.hero.secondaryCTA}
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Trust Row */}
            <div
              data-reveal
              className="flex flex-col sm:flex-row gap-6 text-sm text-text-muted mt-8"
            >
              {siteContent.hero.stats.map((stat, index) => {
                const Icon = iconMap[stat.icon as keyof typeof iconMap];
                return (
                  <div key={index} className="flex items-center gap-2">
                    <Icon size={18} className="text-primary flex-shrink-0" />
                    <span className="font-body">{stat.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual - Right Column (40%) */}
          <div className="md:col-span-5">
            <div
              data-reveal
              className="relative w-full aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=80"
                alt="সুস্থতা ক্লিনিক - আধুনিক চিকিৎসা সেবা"
                className="w-full h-full object-cover"
              />
              {/* Overlay decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="text-primary" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted font-body">
                      আজই শুরু করুন
                    </p>
                    <p className="font-bold text-text font-heading">
                      আপনার স্বাস্থ্যের যত্ন
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

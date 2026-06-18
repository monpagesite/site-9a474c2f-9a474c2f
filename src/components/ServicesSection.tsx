import { Stethoscope, Calendar, HeartPulse } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function ServicesSection() {
  useRevealOnScroll();

  const iconMap = {
    Stethoscope,
    Calendar,
    HeartPulse,
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            data-reveal
            className="text-primary uppercase tracking-wider text-sm font-semibold mb-3 font-body"
          >
            {siteContent.services.overline}
          </p>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text max-w-3xl mx-auto font-heading"
            style={{ letterSpacing: '-0.02em' }}
          >
            {siteContent.services.heading}
          </h2>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            const iconColor = service.iconColor === 'primary' ? 'text-primary' : 'text-secondary';
            
            let cardClasses = 'p-8 rounded-2xl transition-all duration-300 hover:shadow-2xl group';
            
            if (service.style === 'cream-left-border') {
              cardClasses += ' bg-background border-l-4 border-primary';
            } else if (service.style === 'white-shadow') {
              cardClasses += ' bg-white border-2 border-border shadow-lg';
            } else if (service.style === 'gradient-border') {
              cardClasses += ' bg-white border-2 border-transparent relative overflow-hidden';
            }

            return (
              <div key={index} data-reveal className={cardClasses}>
                {service.style === 'gradient-border' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 -z-10"></div>
                )}
                
                {/* Icon and Badge Container */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`${iconColor} transform group-hover:scale-110 transition-transform`}>
                    <Icon size={40} strokeWidth={1.5} />
                  </div>
                  {service.badge && (
                    <span className="bg-primary text-white text-xs px-3 py-1 rounded-full font-medium font-body">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-text mb-3 font-heading">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed mb-4 font-body">
                  {service.description}
                </p>

                {/* Link */}
                <button className="text-primary font-medium text-sm inline-flex items-center hover:translate-x-1 transition-transform font-body">
                  {service.link}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

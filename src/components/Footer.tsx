import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const iconMap = {
    Facebook,
    Instagram,
    Youtube,
  };

  return (
    <footer className="bg-text text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-xl">সু</span>
              </div>
              <span className="text-xl font-bold font-heading">
                সুস্থতা ক্লিনিক
              </span>
            </div>
            <p className="text-white/70 text-sm mb-4 leading-relaxed font-body">
              {siteContent.footer.description}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {siteContent.footer.social.map((social, index) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 font-heading">
              দ্রুত লিংক
            </h3>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-white transition-colors text-sm font-body"
                  >
                    {link.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-bold text-lg mb-4 font-heading">
              বিভাগসমূহ
            </h3>
            <ul className="space-y-3">
              {siteContent.footer.departments.map((dept, index) => (
                <li key={index} className="text-white/70 text-sm font-body">
                  {dept}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 font-heading">
              যোগাযোগ
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-primary flex-shrink-0 mt-1" />
                <a
                  href={`tel:${siteContent.contact.contactInfo.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-white/70 hover:text-white transition-colors text-sm font-body"
                >
                  {siteContent.contact.contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-primary flex-shrink-0 mt-1" />
                <a
                  href={`mailto:${siteContent.contact.contactInfo.email}`}
                  className="text-white/70 hover:text-white transition-colors text-sm font-body"
                >
                  {siteContent.contact.contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary flex-shrink-0 mt-1" />
                <span className="text-white/70 text-sm font-body">
                  {siteContent.contact.contactInfo.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm font-body">
            {siteContent.footer.copyright}
          </p>
          <div className="flex gap-6 text-sm text-white/60">
            <button className="hover:text-white transition-colors font-body">
              গোপনীয়তা নীতি
            </button>
            <button className="hover:text-white transition-colors font-body">
              শর্তাবলী
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

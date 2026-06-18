import { useState } from 'react';
import { Phone, Mail, MapPin, Calendar, Send } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function ContactSection() {
  useRevealOnScroll();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    department: '',
    preferredDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('ধন্যবাদ! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
    setFormData({
      name: '',
      phone: '',
      email: '',
      department: '',
      preferredDate: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const iconMap = {
    Phone,
    Mail,
    MapPin,
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p
            data-reveal
            className="text-primary uppercase tracking-wider text-sm font-semibold mb-3 font-body"
          >
            {siteContent.contact.overline}
          </p>
          <h2
            data-reveal
            className="text-4xl md:text-5xl font-bold text-text mb-6 font-heading"
            style={{ letterSpacing: '-0.02em' }}
          >
            {siteContent.contact.heading}
          </h2>
          <p
            data-reveal
            className="text-lg text-text-muted leading-relaxed font-body"
          >
            {siteContent.contact.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            {siteContent.contact.quickContact.map((contact, index) => {
              const Icon = iconMap[contact.icon as keyof typeof iconMap];
              return (
                <div
                  key={index}
                  data-reveal
                  className="bg-background rounded-2xl p-6 border-2 border-border hover:border-primary/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted mb-1 font-body">
                        {contact.title}
                      </p>
                      {contact.link.startsWith('#') ? (
                        <p className="font-semibold text-text font-body">
                          {contact.value}
                        </p>
                      ) : (
                        <a
                          href={contact.link}
                          className="font-semibold text-primary hover:text-primary/80 transition-colors font-body"
                        >
                          {contact.value}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Hours */}
            <div
              data-reveal
              className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-6 text-white"
            >
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="text-white" size={24} />
                <p className="font-bold font-heading">সেবার সময়</p>
              </div>
              <p className="text-white/90 text-sm leading-relaxed font-body">
                {siteContent.contact.contactInfo.hours}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form
              data-reveal
              onSubmit={handleSubmit}
              className="bg-background rounded-2xl p-8 border-2 border-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors font-body"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors font-body"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors font-body"
                  />
                </div>

                {/* Department */}
                <div>
                  <label
                    htmlFor="department"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.department}
                  </label>
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors font-body bg-white"
                  >
                    <option value="">নির্বাচন করুন</option>
                    {siteContent.contact.departments.map((dept, index) => (
                      <option key={index} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="preferredDate"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.preferredDate}
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors font-body"
                  />
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-text mb-2 font-body"
                  >
                    {siteContent.contact.formPlaceholders.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:outline-none transition-colors resize-none font-body"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-6 w-full flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Send size={20} />
                {siteContent.contact.submitButton}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

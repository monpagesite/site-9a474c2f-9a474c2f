# সুস্থতা ক্লিনিক - Healthcare Website

A modern, professional healthcare website built for সুস্থতা ক্লিনিক (Susthota Clinic), a trusted medical facility in Bangladesh. The site provides information about medical services, doctors, and allows patients to book appointments online.

## 🌟 Features

- **Fully in Bengali**: Complete website in Bangla language for local accessibility
- **Modern Design**: Clean, professional aesthetic with warm, welcoming colors
- **Responsive**: Mobile-first design that works beautifully on all devices
- **Smooth Animations**: Scroll-triggered reveal animations for engaging user experience
- **Appointment Booking**: Integrated contact form for easy appointment scheduling
- **Doctor Profiles**: Showcase of expert medical professionals
- **Patient Testimonials**: Real feedback from satisfied patients
- **Service Overview**: Comprehensive information about medical services offered

## 🚀 Tech Stack

- **Framework**: Vite + React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: 
  - Playfair Display & Noto Serif Bengali (headings)
  - DM Sans & Noto Sans Bengali (body text)

## 🎨 Design System

### Color Palette
- **Primary**: `#0A5C5C` (Deep teal - trust, calm, expertise)
- **Secondary**: `#D4A574` (Warm gold - premium care)
- **Background**: `#FAF8F5` (Warm cream)
- **Surface**: `#FFFFFF` (Pure white)
- **Text**: `#1A1A1A` (Near black)
- **Text Muted**: `#6B6B6B` (Medium gray)

### Typography
- **Headings**: Playfair Display (700) / Noto Serif Bengali
- **Body**: DM Sans (400) / Noto Sans Bengali
- **Line Height**: 1.7 for optimal readability in Bengali script

## 📦 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── DoctorsSection.tsx
│   ├── WhyUsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── hooks/              # Custom React hooks
│   └── useRevealOnScroll.ts
├── lib/                # Data and utilities
│   └── siteContent.ts  # All site content and copy
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and theme
```

## 🛠️ Development

### Installation
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 📝 Content Management

All website content is centralized in `src/lib/siteContent.ts`. To update:

1. Open `src/lib/siteContent.ts`
2. Edit the relevant section (hero, services, doctors, etc.)
3. Save the file - changes will hot-reload in development

## 🎯 Key Sections

1. **Hero**: Eye-catching introduction with primary CTAs
2. **Services**: Three-column grid showcasing main medical services
3. **Doctors**: Profiles of expert medical professionals
4. **Why Us**: Six key differentiators of the clinic
5. **Testimonials**: Patient reviews with ratings
6. **Contact**: Appointment booking form with contact information
7. **Footer**: Complete site navigation and contact details

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast (WCAG AA)
- Focus states on all interactive elements
- Alt text on all images

## 🚀 Deployment

This project is configured for deployment on Vercel:

1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect Vite configuration
3. Deploy with default settings

## 📄 License

All rights reserved - সুস্থতা ক্লিনিক © 2024

## 🤝 Support

For support or inquiries:
- Email: info@susthota.clinic
- Phone: +৮৮০ ১৭১২-৩৪৫৬৭৮
- Address: বাড়ি ২৩, রোড ১২, ধানমন্ডি, ঢাকা - ১২০৯

---

**Built with care for বাংলাদেশের বিশ্বস্ত চিকিৎসা সেবা** 🏥

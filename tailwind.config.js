/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A5C5C',
        secondary: '#D4A574',
        accent: '#0A5C5C',
        background: '#FAF8F5',
        surface: '#FFFFFF',
        text: '#1A1A1A',
        'text-muted': '#6B6B6B',
        border: '#E8E3DC',
        success: '#0A5C5C',
      },
      fontFamily: {
        heading: ['Playfair Display', 'Noto Serif Bengali', 'serif'],
        body: ['DM Sans', 'Noto Sans Bengali', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      boxShadow: {
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      },
      transitionDuration: {
        '300': '300ms',
        '700': '700ms',
      },
      transitionTimingFunction: {
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}

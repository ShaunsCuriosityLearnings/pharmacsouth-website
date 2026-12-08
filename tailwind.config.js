/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pharma: {
          navy: '#0B1F3A',
          ink: '#0F172A',
          slate: '#475569',
          muted: '#64748B',
          ice: '#F4F7FA',
          paper: '#FFFFFF',
          teal: '#0F766E',
          'teal-light': '#0D9488',
          cobalt: '#1D4ED8',
          emerald: '#059669',
          gold: '#B45309',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '1.5rem',
          lg: '2rem',
        },
      },
    },
  },
  plugins: [],
}

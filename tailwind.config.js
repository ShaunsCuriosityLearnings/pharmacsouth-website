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
          deep: '#061224',
          ink: '#0F172A',
          slate: '#475569',
          muted: '#64748B',
          ice: '#F3F5F8',
          warm: '#F7F5F0',
          paper: '#FFFFFF',
          rule: '#E2E8F0',
          crimson: '#D71F27',
          'crimson-dark': '#B3171E',
          cobalt: '#0A5EB0',
          'cobalt-light': '#1677D4',
          teal: '#176B87',
          'teal-dark': '#115268',
          'teal-mist': '#EFF6F8',
          'teal-border': '#C5DDE5',
          amber: '#D97706',
          gold: '#B45309',
          emerald: '#059669',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',
          sm: '1.75rem',
          lg: '2.5rem',
        },
      },
    },
  },
  plugins: [],
}

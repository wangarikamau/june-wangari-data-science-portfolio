/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#f2f0e9',
        paper: '#fbfaf6',
        ink: '#101b1a',
        moss: '#0b6b57',
        mossDeep: '#083b36',
        mist: '#dce8e1',
        sand: '#d8d5c8',
        muted: '#58655f',
        line: '#d5d2c6',
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 80px -48px rgba(16, 27, 26, 0.45)',
        lift: '0 30px 80px -50px rgba(16, 27, 26, 0.55)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fade: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        fade: 'fade 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}

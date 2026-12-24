/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F8F3',
        forest: '#123C32',
        emerald: '#15966B',
        lime: '#C8ED70',
        amber: '#E9A34A',
        charcoal: '#252D29',
        sage: '#78847D',
        border: '#E5EAE3',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

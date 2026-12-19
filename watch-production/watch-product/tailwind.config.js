/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#141414',
        charcoal: '#20201E',
        ivory: '#F4F1EA',
        paper: '#FAF9F6',
        muted: '#9A9892',
        bronze: '#927B5D',
        'bronze-dark': '#735F46',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        widestBrand: '0.26em',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      maxWidth: {
        editorial: '1440px',
      },
    },
  },
  plugins: [],
};

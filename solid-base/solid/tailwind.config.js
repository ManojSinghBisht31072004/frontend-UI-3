/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#26351C',
          deep: '#192416',
          hover: '#1F2C17',
        },
        ivory: '#F7F5ED',
        cream: '#EFEBDF',
        charcoal: '#292A24',
        muted: '#77776E',
        border: '#E4E0D5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

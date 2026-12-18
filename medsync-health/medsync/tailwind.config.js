/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071528',
          900: '#0B1F3A',
          800: '#133157',
          700: '#1E436E',
        },
        teal: {
          50: '#EDF9F7',
          100: '#D2F1EC',
          500: '#149B8C',
          600: '#0D8578',
          700: '#0B6B61',
        },
        ice: {
          50: '#F7FBFE',
          100: '#EEF6FC',
          200: '#DCEAF5',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};

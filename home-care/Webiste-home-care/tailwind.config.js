/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F1F6F3',
          100: '#DDE8E1',
          200: '#BBD1C4',
          300: '#8EB29E',
          400: '#608E76',
          500: '#3D6E55',
          600: '#2A543F',
          700: '#1D4230',
          800: '#143B29',
          900: '#0E291C',
          950: '#081911',
        },
        ivory: {
          50: '#FDFCF9',
          100: '#FAF7F0',
          200: '#F3EDE0',
          300: '#EAE0CC',
          400: '#DCCBB0',
        },
        gold: {
          100: '#FAF2DF',
          200: '#F2E0B5',
          300: '#E5C67E',
          400: '#D4A94E',
          500: '#C49435',
          600: '#A57824',
        },
        sage: {
          100: '#EEF3EF',
          200: '#D5E0D8',
          400: '#7D9687',
          600: '#556D5F',
          700: '#42564B',
        },
        pine: {
          900: '#14241B',
          700: '#2D4136',
          600: '#465B50',
          500: '#5F7368',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px -12px rgba(20, 59, 41, 0.08)',
        elevated: '0 16px 40px -16px rgba(20, 59, 41, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

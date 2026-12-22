/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF9F5',
        sage: {
          DEFAULT: '#A5B69B',
          soft: '#EAF0E6',
          muted: '#C8D3C1',
          deep: '#5F7358',
        },
        forest: {
          DEFAULT: '#253B32',
          hover: '#1B2C25',
          soft: '#324D42',
        },
        peach: {
          DEFAULT: '#F2C7B5',
          soft: '#F9EAE3',
          deep: '#D99B82',
        },
        charcoal: '#292D2A',
        muted: '#5C635E',
        line: '#E5E3DC',
      },
      fontFamily: {
        display: ['"DM Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1.25rem',
        image: '1.5rem',
      },
    },
  },
  plugins: [],
};

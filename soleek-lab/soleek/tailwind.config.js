/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1557E8',
          hover: '#1146BE',
        },
        navy: {
          DEFAULT: '#101B38',
          dark: '#0D2459',
        },
        surface: {
          bg: '#F3F6FC',
          white: '#FFFFFF',
        },
        body: '#536078',
        line: '#DCE2EC',
        success: '#159568',
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};

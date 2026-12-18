/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F3F0FF',
          100: '#E8E0FF',
          200: '#D4C5FF',
          500: '#7448FF',
          600: '#6338F6',
          700: '#5227E5',
          800: '#421DB8',
          900: '#2E1484',
        },
        sidebar: {
          DEFAULT: '#0F1121',
          hover: '#1A1D35',
          border: '#1E223B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

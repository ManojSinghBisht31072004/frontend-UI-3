/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#14243A',
        'navy-deep': '#0E1A2B',
        electric: '#3478F6',
        'electric-hover': '#2563EB',
        canvas: '#FFFFFF',
        surface: '#F7F9FC',
        'surface-alt': '#EEF2F7',
        body: '#495568',
        muted: '#64748B',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

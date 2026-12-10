/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0B0A',
        espresso: '#181412',
        ivory: '#F9F4EB',
        aurum: {
          DEFAULT: '#D4AF37',
          light: '#F5D77F',
          dark: '#9E7B1E',
        },
        crimson: '#C84B31',
        amber: '#E07A2B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

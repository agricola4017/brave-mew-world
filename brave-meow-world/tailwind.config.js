/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#4A3728',
        cream: '#FAF3E6',
        mint: '#C8E6D5',
        salmon: '#F6A896',
        mustard: '#F2CC8F',
        slatecorp: '#8D99AE',
        alertred: '#E07A5F',
      },
      fontFamily: {
        display: ['"Trebuchet MS"', '"Rounded Mplus 1c"', 'system-ui', 'sans-serif'],
        mono: ['"Courier New"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        accent: '#10b981',
        'text-primary': '#FFFFFF',
        'text-secondary': '#94a3b8',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        main: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.5em',
      }
    },
  },
  plugins: [],
}

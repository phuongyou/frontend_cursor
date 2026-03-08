/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ctm-green': '#217346',
        'ctm-green-dark': '#1a5c38',
        'ctm-green-light': '#1e6b45',
        'ctm-red': '#9b1c1c',
        'ctm-amber': '#92600a',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Calibri', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

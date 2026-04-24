/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-orange': '#FF7F27',
        'primary-blue': '#0070C0',
        'deep-black': '#000000',
        'light-gray': '#D9D9D9',
        'medium-gray': '#C0C0C0',
        'success-green': '#00B050',
        'alert-red': '#FF0000',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
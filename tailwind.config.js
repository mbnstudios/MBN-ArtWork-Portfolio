/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        signature: ['"Caveat"', 'cursive'],
        sans: ['"Tajawal"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
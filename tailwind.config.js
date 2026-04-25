/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'donghua-bg': '#0a0f1e',
        'donghua-primary': '#ff3e7f',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      screens: {
        'xl': '1480px',
    // => @media (min-width: 1280px) { ... }
      },
    },
  
  },
  plugins: [],
}

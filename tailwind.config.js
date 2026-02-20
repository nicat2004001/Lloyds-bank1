/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lloyds-green': '#006A4E',
        'lloyds-green-dark': '#005238',
        'lloyds-green-light': '#008060',
        // Цвет фона логотипа — подбери по фото (варианты: #00796B #00838F #006B5B #0097A7)
        'lloyds-teal': '#00796B',
      },
    },
  },
  plugins: [],
}

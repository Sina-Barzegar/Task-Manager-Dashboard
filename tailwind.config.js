/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx,css}",
  ],
  theme: {
    extend: {
      fontFamily: {
        interBold: ["interBold", "iran-sans"],
        interLight: ["interLight", "iran-sans"],
        interMedium: ["interMedium", "iran-sans"],
        vazir: ["vazir", "iran-sans"]
      },
      colors: {
        primaryText: '#1a1a1a',
        secondaryText: '#545454',
        darkGreen: '#144a31',
        lightGreen: '#207950',
        sectionGray: '#f0f0f0',
      }
    },
  },
  plugins: [],
}


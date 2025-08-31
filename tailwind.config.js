
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        GRAY: '#B5B5B5',
        ORANGE: '#FFAC74',
        MINT: '#5CE1E6',
        PURPLE: '#A182F8',
        DARK: "#444"
      }
    },
  },
  plugins: [],
}

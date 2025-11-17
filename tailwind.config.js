/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#E53935", // Red
          hover: "#C62828", // Darker red
        },
        secondary: {
          DEFAULT: "#212121", // Black
          light: "#424242",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "Poppins", "Open Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
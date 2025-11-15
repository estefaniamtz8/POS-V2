/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B5FBF",
        secondary: "#4A6FA5",
        accent: "#1ABC9C",
        danger: "#E74C3C",
        warning: "#F39C12",
        light: "#F8F7FF",
        dark: "#2D3047",
      },
    },
  },
  plugins: [],
};

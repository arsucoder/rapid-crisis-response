/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaf6",
          100: "#d8f2e7",
          500: "#1f7a5a",
          600: "#16634a",
          700: "#0f4a37",
        },
        alert: {
          50: "#fff4ec",
          100: "#ffe5d1",
          500: "#dd6b20",
          700: "#9c4221",
        },
      },
      fontFamily: {
        sans: ["Segoe UI", "Tahoma", "Geneva", "Verdana", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      colors: {
        brand: { 500: "#3b82f6", 600: "#2563eb" }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,.06)"
      }
    },
  },
  plugins: [],
};

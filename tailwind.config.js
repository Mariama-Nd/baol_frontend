/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        primary: "#0ea5a5",
        accent: "#0f766e",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  // (facultatif en v4, mais OK de le laisser)
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
};
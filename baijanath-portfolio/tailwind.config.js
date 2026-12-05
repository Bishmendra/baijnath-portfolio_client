/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#0F3D2E", light: "#14533E" },
        turmeric: { DEFAULT: "#C88A1E", bright: "#EAB308" },
        herb: { DEFAULT: "#FAF8F3", deep: "#F3EFE6" },
        ink: "#16201C",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

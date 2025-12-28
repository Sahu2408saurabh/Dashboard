/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B0F14",
        secondary: "#111827",
        gold: "#D4AF37",
        mutedGold: "#BFA75A",
        borderDark: "#1F2933",
      },
    },
  },
  plugins: [],
};

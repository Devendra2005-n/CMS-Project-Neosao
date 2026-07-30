import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0F172A",
          accent: "#DB2777",
          accentDark: "#9D174D",
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
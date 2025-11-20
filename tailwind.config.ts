import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        buttercup: "#FFD75E", // Bright yellow-gold
        gelatin: "#FF8A3C", // Orange
        babypink: "#FFB7D5", // Soft pink
        midnight: "#0A0B1A", // Deep blue-black
        sunshine: "#FFF9E6", // Pastel yellow background
        cream: "#FFFBF0", // Light cream
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [],
};
export default config;

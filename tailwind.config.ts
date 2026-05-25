import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        saffron: "#E67E22",
        deepSaffron: "#C65D00",
        gold: "#D4AF37",
        ivory: "#FFF8E7",
        dark: "#2F1E12",
        muted: "#6E5A45",
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
        devanagari: [
          "var(--font-noto-devanagari)",
          "Noto Serif Devanagari",
          "serif",
        ],
      },
      boxShadow: {
        divine: "0 20px 60px rgba(212, 175, 55, 0.25)",
      },
    },
  },
};

export default config;

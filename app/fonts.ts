import {
  Cormorant_Garamond,
  Inter,
  Noto_Serif_Devanagari,
} from "next/font/google";

/** Matches index.html Google Fonts: Cormorant Garamond, Inter, Noto Serif Devanagari */
export const fontHeading = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const fontBody = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const fontDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["500"],
  display: "swap",
});

export const fontClassNames = [
  fontHeading.variable,
  fontBody.variable,
  fontDevanagari.variable,
].join(" ");

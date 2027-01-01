import { Noto_Sans_Devanagari } from "next/font/google";

export const devanagariFont = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  display: "swap",
  variable: "--font-devanagari",
  preload: false,
});

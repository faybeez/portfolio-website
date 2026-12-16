import { Albert_Sans, Unbounded } from "next/font/google";

export const headingFont = Unbounded({
  subsets: ["latin"], weight: "600", variable: "--font-heading", display: "swap",
});
export const bodyFont = Albert_Sans({
  subsets: ["latin"], weight: "500", variable: "--font-body", display: "swap",
});

import type { Metadata } from "next";
import { Albert_Sans, Unbounded, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const heading = Unbounded({
  variable: "--font-heading",
  weight: "600",
  subsets: ["latin"],
});

const body = Albert_Sans({
  variable: "--font-body",
  weight: "500",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Faybeata | Software Designer",
  description: "Faybeata, a software designer based in Singapore.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(heading.variable, body.variable, "font-sans", geist.variable)}>
      <body id="home">{children}</body>
    </html>
  );
}

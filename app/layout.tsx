import type { Metadata } from "next";
import { Anton, Barlow } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "IRONHOUSE | Gym concept",
  description: "A demo gym website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><meta name="darkreader-lock" /></head>
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
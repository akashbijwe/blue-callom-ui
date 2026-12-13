import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const font = Figtree({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SMARTCharts | Faster insights. Smarter decisions.",
  description: "AI-powered visuals that turn complex therapy notes into clear, data-backed discharge decisions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

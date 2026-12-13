import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const font = Space_Grotesk({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vroom Power | Solar-Direct Smart Power Management Technology",
  description: "Power intelligence for the energy-first era. The VS3000 solar-direct control center: no battery, no permitting, up to 98% efficient. Patent-pending. Made in USA.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

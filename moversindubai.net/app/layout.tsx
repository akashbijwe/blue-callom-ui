import type { Metadata } from "next";
import { Big_Shoulders, Hanken_Grotesk, DM_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MobileBar } from "@/components/Interactive";
import "./globals.css";

const display = Big_Shoulders({ variable: "--font-display", subsets: ["latin"], weight: ["700", "800", "900"] });
const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Movers in Dubai | Fixed-price movers and packers, 24/7",
  description: "Movers in Dubai: house, apartment, villa and office moving across Dubai. Fixed quotes on WhatsApp, 0% advance, free packing materials, open 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body><Header /><main>{children}</main><Footer /><MobileBar /></body>
    </html>
  );
}

import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const serif = Bodoni_Moda({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "MD Aishwaryam | Luxury residences and commercial spaces in Pune",
  description: "MD Aishwaryam, creators of Aishwaryam: premium 1, 2 and 3 BHK homes and commercial spaces in Pimpri-Chinchwad, Pune, built on trust and quality since 1991.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

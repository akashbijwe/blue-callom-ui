import type { Metadata } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Primex Technical Services | Renovation, fit-out, pools & landscaping in Dubai",
  description: "Primex Technical Services LLC: villa, apartment, kitchen, bathroom and office renovation, flooring, painting, pools and landscaping across Dubai, Sharjah and Abu Dhabi. Free quotation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

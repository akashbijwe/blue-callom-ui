import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const font = Manrope({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Verden Logistics | Automotive shipping, freight & project cargo from Dubai",
  description: "Verden Logistics LLC connects Dubai with the world: global automotive shipping, RoRo, sea and air freight, freight forwarding, project cargo, customs clearance and vehicle inspection.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

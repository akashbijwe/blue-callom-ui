import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple, StickyBar } from "@/components/Interactive";
import "./globals.css";

const sans = Jost({ variable: "--font-sans", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Altius India Marketing Solutions | Corporate gifting and service apartments in Pune",
  description: "Altius India Marketing Solutions (AIMS): corporate gifting for employees and service apartments for business travellers in Pune and Goa. Aim higher.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><StickyBar /><Ripple /></body>
    </html>
  );
}

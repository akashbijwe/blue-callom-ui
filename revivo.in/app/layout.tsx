import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { WA } from "@/lib/data";
import "./globals.css";

const font = Manrope({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Revivo | Dry Cleaning & Laundry with Free Pickup and Drop",
  description: "India's most affordable dry cleaning and laundry brand. Free pickup and drop, German machinery, bio-compostable packaging. Open 7 days.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Header />{children}<Footer />
        <a className="wa" href={WA("Hi Revivo, I would like to book a pickup.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
      </body>
    </html>
  );
}

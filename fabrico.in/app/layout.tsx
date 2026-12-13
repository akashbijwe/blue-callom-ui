import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { WA } from "@/lib/data";
import "./globals.css";

const font = Manrope({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Fabrico | Premium Laundry & Dry Cleaning in 100+ Indian Cities",
  description: "India's largest laundry and dry cleaning chain. Free pickup and delivery above ₹349, express in 24 hours, and up to 20% off your first order.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Header />{children}<Footer />
        <a className="wa" href={WA("Hi Fabrico, I would like to schedule a pickup.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
      </body>
    </html>
  );
}

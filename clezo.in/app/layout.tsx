import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { WA } from "@/lib/data";
import "./globals.css";

const font = Manrope({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  title: "Clezo Express Laundry | Eco-safe Dry Cleaning in Thane & Pune",
  description: "PERC-free hydrocarbon dry cleaning, laundry by kilo, steam press and shoe spa with free doorstep pickup across Thane and Pune.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Header />{children}<Footer />
        <a className="wa" href={WA("Hi Clezo, I am reaching out for garment care assistance.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
      </body>
    </html>
  );
}

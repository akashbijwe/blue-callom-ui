import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { WHATSAPP } from "@/lib/data";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tumbledry | India's Largest Laundry & Dry Cleaning Chain",
  description: "Free pickup & delivery, dry cleaning, laundry, shoe, leather, curtain and carpet cleaning. 1600+ stores across 650+ cities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Header />{children}<Footer />
        <a className="wa" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
      </body>
    </html>
  );
}

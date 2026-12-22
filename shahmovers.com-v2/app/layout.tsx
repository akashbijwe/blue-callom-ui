import type { Metadata } from "next";
import { Archivo, Archivo_Narrow, Oswald } from "next/font/google";
import BookBar from "@/components/BookBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const oswald = Oswald({ variable: "--f-oswald", subsets: ["latin"], weight: ["700"], display: "swap" });
const archivo = Archivo({ variable: "--f-archivo", subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const narrow = Archivo_Narrow({ variable: "--f-narrow", subsets: ["latin"], weight: ["500"], display: "swap" });

export const metadata: Metadata = {
  title: "Shah Movers | Movers and packers in Dubai, UAE",
  description: "Shah Movers: residential and commercial movers, packing, storage, packing materials and handyman services across the UAE. We work 24 hours, 7 days a week.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} ${archivo.variable} ${narrow.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <BookBar />
      </body>
    </html>
  );
}

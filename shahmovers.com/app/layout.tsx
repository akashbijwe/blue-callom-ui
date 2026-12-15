import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const font = Rubik({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Shah Movers | Movers and packers in Dubai, UAE",
  description: "Shah Movers: residential and commercial movers, packing, storage, packing materials and handyman services across the UAE. We work 24 hours, 7 days a week.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

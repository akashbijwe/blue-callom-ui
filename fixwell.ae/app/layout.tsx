import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const sans = Inter({ variable: "--font-sans", subsets: ["latin"] });
const serif = Archivo({ variable: "--font-serif", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: "Fixwell | Home maintenance, repair and renovation in Dubai",
  description: "Fixwell Technical Services LLC: AC maintenance, painting, electrical, plumbing, joinery, landscaping and home renovation across Dubai since 2014. Free consultation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

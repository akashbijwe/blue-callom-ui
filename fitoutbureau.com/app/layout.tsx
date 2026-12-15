import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { StickyBar } from "@/components/Interactive";
import "./globals.css";

const sans = Archivo({ variable: "--font-sans", subsets: ["latin"], axes: ["wdth"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fitout Bureau Interiors | Interior design and fit-out contractors in Dubai",
  description: "Fitout Bureau Interiors: architectural and interior design, turnkey fit-out, joinery, MEP, authority approvals and bespoke furniture for homes, offices, retail and hospitality across the UAE.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body><Header />{children}<Footer /><StickyBar /></body>
    </html>
  );
}

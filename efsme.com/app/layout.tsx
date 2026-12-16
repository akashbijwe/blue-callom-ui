import type { Metadata } from "next";
import { DM_Mono, Onest, Syne } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MobileBar } from "@/components/Interactive";
import "./globals.css";

const display = Syne({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const sans = Onest({ variable: "--font-sans", subsets: ["latin"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "EFS Facilities Services Group | Integrated facilities management across MEASA",
  description: "EFS Facilities Services Group: integrated facilities management, technical operations, soft services, consultancy, project management and Bio Clean across 25 countries. Head office in Dubai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body><Header />{children}<Footer /><MobileBar /></body>
    </html>
  );
}

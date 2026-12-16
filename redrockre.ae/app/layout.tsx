import type { Metadata } from "next";
import { Big_Shoulders, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MobileBar } from "@/components/Interactive";
import "./globals.css";

const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"] });
const disp = Big_Shoulders({ variable: "--font-disp", subsets: ["latin"], weight: ["600", "700", "800", "900"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "RedRock Real Estate | Commercial warehouses, offices and plots in Dubai",
  description: "RedRock Real Estate: premium offices, industrial warehouses, showrooms, labour camps and commercial plots for rent and sale in Dubai and Sharjah. Property management and project evaluation since 2004.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${disp.variable} ${mono.variable}`}>
      <body><Header /><main>{children}</main><Footer /><MobileBar /></body>
    </html>
  );
}

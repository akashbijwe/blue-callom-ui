import type { Metadata } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const sans = Sora({ variable: "--font-sans", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "Aerial Vantage | Intelligent Drone Data Technology & Flying Missions",
  description: "Accelerating business value with drone data. The Accelerate geospatial platform, FLOE mission planning and Drone Flights as a Service.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

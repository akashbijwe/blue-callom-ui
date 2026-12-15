import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Mono, DM_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { StickyBar } from "@/components/Interactive";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: "HMSD Handyman Services Dubai | Small jobs, done properly, 24/7",
  description: "HMSD Handyman Services Dubai: drilling, TV mounting, curtains, shelves, furniture assembly, carpentry, plumbing, electrical and more for apartments, villas and offices. Book on WhatsApp, 24/7.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body><Header /><main>{children}</main><Footer /><StickyBar /></body>
    </html>
  );
}

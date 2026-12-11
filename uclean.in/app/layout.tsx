import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UClean | India's Top Laundry & Dry-Cleaning Brand",
  description: "Doorstep pick-up and drop, laundry by the kilo, dry cleaning, steam ironing and more — 700+ stores in 200+ cities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /></body>
    </html>
  );
}

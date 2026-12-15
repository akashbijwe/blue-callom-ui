import type { Metadata } from "next";
import { Fraunces, Albert_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple, StickyBar } from "@/components/Interactive";
import "./globals.css";

const sans = Albert_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"] });

export const metadata: Metadata = {
  title: "Dubai Wall Paint Services | Wall painting, wallpaper and tile fixing in Dubai",
  description: "Professional wall painting, wallpaper fixing and tile fixing for apartments, villas, offices and commercial properties across Dubai. Free quote, premium heat-resistant paints.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><StickyBar /><Ripple /></body>
    </html>
  );
}

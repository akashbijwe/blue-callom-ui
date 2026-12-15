import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Ripple } from "@/components/Interactive";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Bricolage_Grotesque({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reesha General Trading | Agro commodity and foodstuff export from Dubai",
  description: "Reesha General Trading LLC is one of the UAE's biggest international agro commodity foodstuff export trading companies: rice, flour, grains, spices, milk powder, canned foods and oil, since 2016.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body><Header />{children}<Footer /><Ripple /></body>
    </html>
  );
}

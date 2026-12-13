import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cremmjoy | Soft Serve & Frozen Drink Machines with No Disassembly or Cleaning",
  description: "The better, safer way to make soft serve. Patented soft-serve and frozen-beverage machines that need no disassembly, cleaning or sanitising.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /></body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E3 Energy Solution | Pipeline Rehabilitation with Composite Pipe-in-Pipe",
  description: "E3 rehabilitates old steel pipelines by pulling modern composite pipe through them. Your trusted remediation partner across the US and Canada.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body><Header />{children}<Footer /></body>
    </html>
  );
}

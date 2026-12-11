import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BlueCallom | Enterprise AI Workflow Solutions",
  description: "Enterprise AI workflow solutions, reimagined.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <div className="bg-orbs" aria-hidden>
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none"><g fill="none" stroke="#fff" strokeWidth="2" opacity=".75"><path d="M-50 650C300 420 520 820 880 520S1300 140 1500 260"/><path d="M-50 720C300 500 540 880 900 590S1300 230 1500 340" opacity=".6"/><path d="M-50 800C320 590 560 930 920 660S1320 320 1500 430" opacity=".4"/></g></svg>
          <span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="orb o4" />
        </div>
        {children}
      </body>
    </html>
  );
}

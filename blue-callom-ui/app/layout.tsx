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
          <span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="orb o4" />
        </div>
        {children}
      </body>
    </html>
  );
}

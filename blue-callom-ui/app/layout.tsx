import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import BackgroundPicker from "@/components/BackgroundPicker";
import "./globals.css";

const font = Plus_Jakarta_Sans({ variable: "--font-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BlueCallom | Enterprise AI Workflow Solutions",
  description: "Enterprise AI workflow solutions, reimagined.",
};

// applies the saved background before first paint
const initBg = `try{var b=localStorage.getItem("bc-bg");if(["corporate","slate","indigo","emerald","sand"].indexOf(b)>-1)document.documentElement.style.setProperty("--bg-img","url(/backgrounds/"+b+".jpg)")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initBg }} /></head>
      <body>
        <div className="bg-orbs" aria-hidden />
        {children}
        <BackgroundPicker />
      </body>
    </html>
  );
}
